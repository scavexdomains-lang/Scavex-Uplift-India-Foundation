import { NextResponse } from "next/server";
import {
  getDonationByOrderId,
  markDonationPaid,
  recordWebhookEventIfNew,
  updateDonationStatus,
  writeAuditLog,
} from "@/lib/db";
import { verifyRazorpayWebhookSignature } from "@/lib/razorpay";
import { generateReference } from "@/lib/security";

export async function POST(req: Request) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature") || "";

    if (!verifyRazorpayWebhookSignature(rawBody, signature)) {
      return NextResponse.json({ error: "Invalid webhook signature." }, { status: 400 });
    }

    const payload = JSON.parse(rawBody);
    const eventType = String(payload.event || "");
    const paymentEntity = payload?.payload?.payment?.entity;
    const orderEntity = payload?.payload?.order?.entity;

    const orderId: string | undefined = paymentEntity?.order_id || orderEntity?.id;
    const paymentId: string | undefined = paymentEntity?.id;

    // Deduplicate webhook events using Razorpay's event-id header or stable composite key
    const eventId =
      req.headers.get("x-razorpay-event-id") ||
      `${eventType}:${orderId || "no-order"}:${paymentId || "no-payment"}:${payload.created_at || ""}`;

    const isNew = await recordWebhookEventIfNew({
      eventId,
      eventType,
      orderId: orderId || null,
      paymentId: paymentId || null,
      payloadJson: rawBody.slice(0, 10000),
    });

    if (!isNew) {
      return NextResponse.json({ received: true, duplicate: true });
    }

    if (!orderId) {
      return NextResponse.json({ received: true });
    }

    const donation = await getDonationByOrderId(orderId);
    if (!donation) {
      return NextResponse.json({ received: true });
    }

    if (eventType === "payment.captured" || eventType === "order.paid") {
      if (paymentEntity && Number(paymentEntity.amount) !== donation.amountPaise) {
        await updateDonationStatus({
          razorpayOrderId: orderId,
          razorpayPaymentId: paymentId || null,
          status: "failed",
          failureReason: "Webhook amount mismatch.",
        });
        return NextResponse.json({ received: true });
      }

      const receiptNumber = donation.receiptNumber || generateReference("SUIF-RCT");
      const paid = await markDonationPaid({
        razorpayOrderId: orderId,
        razorpayPaymentId: paymentId || donation.razorpayPaymentId || "webhook-verified",
        receiptNumber,
        signatureVerified: true,
      });

      if (paid) {
        await writeAuditLog({
          actor: "razorpay_webhook",
          action: "DONATION_WEBHOOK_CAPTURED",
          entityType: "donation",
          entityId: paid.donationRef,
          details: `Event ${eventType} verified; Receipt ${paid.receiptNumber}`,
        });
      }
    } else if (eventType === "payment.failed") {
      await updateDonationStatus({
        razorpayOrderId: orderId,
        razorpayPaymentId: paymentId || null,
        status: "failed",
        failureReason: paymentEntity?.error_description || "Payment failed at gateway.",
      });
      await writeAuditLog({
        actor: "razorpay_webhook",
        action: "DONATION_WEBHOOK_FAILED",
        entityType: "donation",
        entityId: donation.donationRef,
        details: paymentEntity?.error_description || "payment.failed",
      });
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("Razorpay webhook error:", err);
    return NextResponse.json({ error: "Webhook processing error." }, { status: 500 });
  }
}
