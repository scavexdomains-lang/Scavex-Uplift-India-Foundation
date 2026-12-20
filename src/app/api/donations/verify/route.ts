import { NextResponse } from "next/server";
import { z } from "zod";
import { getDonationByOrderId, markDonationPaid, updateDonationStatus, writeAuditLog } from "@/lib/db";
import { getRazorpayClient, isRazorpayConfigured, verifyRazorpayPaymentSignature } from "@/lib/razorpay";
import { checkRateLimit, createReceiptAccessToken, generateReference, getClientIp } from "@/lib/security";

const verifySchema = z.object({
  razorpay_order_id: z.string().trim().min(5).max(80),
  razorpay_payment_id: z.string().trim().min(5).max(80),
  razorpay_signature: z.string().trim().min(16).max(200),
});

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req.headers);
    if (!checkRateLimit(`verify-donation:${ip}`, 20, 60_000)) {
      return NextResponse.json({ error: "Rate limit exceeded." }, { status: 429 });
    }

    if (!isRazorpayConfigured()) {
      return NextResponse.json({ error: "Razorpay gateway is not configured." }, { status: 503 });
    }

    const body = await req.json();
    const parsed = verifySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payment verification payload." }, { status: 400 });
    }

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = parsed.data;

    const donation = await getDonationByOrderId(razorpay_order_id);
    if (!donation) {
      return NextResponse.json({ error: "Donation order record not found." }, { status: 404 });
    }

    // 1. Cryptographic signature verification
    const signatureValid = verifyRazorpayPaymentSignature({
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      signature: razorpay_signature,
    });

    if (!signatureValid) {
      await updateDonationStatus({
        razorpayOrderId: razorpay_order_id,
        razorpayPaymentId: razorpay_payment_id,
        status: "failed",
        failureReason: "Invalid payment signature detected during server verification.",
      });
      await writeAuditLog({
        actor: "payment_verifier",
        action: "DONATION_SIGNATURE_MISMATCH",
        entityType: "donation",
        entityId: donation.donationRef,
        details: `Order ${razorpay_order_id} / Payment ${razorpay_payment_id}`,
      });
      return NextResponse.json({ error: "Payment signature verification failed." }, { status: 400 });
    }

    // 2. Server-to-server Razorpay payment status, amount, and order validation
    const razorpay = getRazorpayClient();
    const payment = await razorpay.payments.fetch(razorpay_payment_id);

    if (
      payment.order_id !== donation.razorpayOrderId ||
      Number(payment.amount) !== donation.amountPaise ||
      payment.currency !== donation.currency
    ) {
      await updateDonationStatus({
        razorpayOrderId: razorpay_order_id,
        razorpayPaymentId: razorpay_payment_id,
        status: "failed",
        failureReason: "Payment amount, currency, or order ID mismatch.",
      });
      return NextResponse.json(
        { error: "Payment amount or order details do not match server records." },
        { status: 400 }
      );
    }

    if (payment.status === "captured") {
      const receiptNumber = donation.receiptNumber || generateReference("SUIF-RCT");
      const paidRecord = await markDonationPaid({
        razorpayOrderId: razorpay_order_id,
        razorpayPaymentId: razorpay_payment_id,
        receiptNumber,
        signatureVerified: true,
      });

      if (!paidRecord || !paidRecord.receiptNumber) {
        return NextResponse.json({ error: "Failed to finalize verified donation record." }, { status: 500 });
      }

      await writeAuditLog({
        actor: "payment_verifier",
        action: "DONATION_VERIFIED_PAID",
        entityType: "donation",
        entityId: paidRecord.donationRef,
        details: `Receipt ${paidRecord.receiptNumber} issued for ${razorpay_payment_id}`,
      });

      const receiptToken = createReceiptAccessToken(paidRecord.donationRef, paidRecord.receiptNumber);

      return NextResponse.json({
        verified: true,
        status: "paid",
        donationRef: paidRecord.donationRef,
        receiptNumber: paidRecord.receiptNumber,
        razorpayPaymentId: paidRecord.razorpayPaymentId,
        razorpayOrderId: paidRecord.razorpayOrderId,
        amountInr: paidRecord.amountPaise / 100,
        purpose: paidRecord.purpose,
        donorName: paidRecord.fullName,
        paidAt: paidRecord.paidAt,
        receiptToken,
      });
    }

    if (payment.status === "authorized" || payment.status === "created") {
      await updateDonationStatus({
        razorpayOrderId: razorpay_order_id,
        razorpayPaymentId: razorpay_payment_id,
        status: "pending",
        failureReason: `Payment status is currently '${payment.status}'. Awaiting capture confirmation.`,
      });
      return NextResponse.json(
        {
          verified: false,
          status: "pending",
          donationRef: donation.donationRef,
          message:
            "Your payment is currently pending confirmation from your bank. Once captured, your receipt will be available via Receipt Retrieval.",
        },
        { status: 202 }
      );
    }

    await updateDonationStatus({
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
      status: "failed",
      failureReason: payment.error_description || `Payment status: ${payment.status}`,
    });

    return NextResponse.json(
      { error: "Payment was not completed successfully.", status: "failed" },
      { status: 400 }
    );
  } catch (err) {
    console.error("Verify donation error:", err);
    return NextResponse.json(
      { error: "Unable to verify payment right now. Please check receipt lookup shortly." },
      { status: 500 }
    );
  }
}
