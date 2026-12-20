import { NextResponse } from "next/server";
import { z } from "zod";
import { getDonationByOrderId, updateDonationStatus, writeAuditLog } from "@/lib/db";
import { checkRateLimit, getClientIp, sanitizeText } from "@/lib/security";

const statusSchema = z.object({
  razorpay_order_id: z.string().trim().min(5).max(80),
  status: z.enum(["failed", "cancelled"]),
  reason: z.string().max(240).optional(),
  razorpay_payment_id: z.string().max(80).optional(),
});

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req.headers);
    if (!checkRateLimit(`mark-status:${ip}`, 30, 60_000)) {
      return NextResponse.json({ error: "Rate limit exceeded." }, { status: 429 });
    }

    const body = await req.json();
    const parsed = statusSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    const { razorpay_order_id, status, reason, razorpay_payment_id } = parsed.data;
    const existing = await getDonationByOrderId(razorpay_order_id);
    if (!existing) {
      return NextResponse.json({ error: "Order not found." }, { status: 404 });
    }

    // Never downgrade a verified paid transaction
    if (existing.status === "paid") {
      return NextResponse.json({ status: "paid" });
    }

    await updateDonationStatus({
      razorpayOrderId: razorpay_order_id,
      status,
      razorpayPaymentId: razorpay_payment_id || null,
      failureReason: reason ? sanitizeText(reason, 240) : `Checkout ${status} by donor`,
    });

    await writeAuditLog({
      actor: "donor_checkout",
      action: `DONATION_${status.toUpperCase()}`,
      entityType: "donation",
      entityId: existing.donationRef,
      details: reason ? sanitizeText(reason, 240) : status,
    });

    return NextResponse.json({ status });
  } catch (err) {
    console.error("Mark donation status error:", err);
    return NextResponse.json({ error: "Unable to update status." }, { status: 500 });
  }
}
