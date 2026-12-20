import { NextResponse } from "next/server";
import { z } from "zod";
import { getDonationByReceiptNumber, getDonationByRef } from "@/lib/db";
import { checkRateLimit, createReceiptAccessToken, getClientIp } from "@/lib/security";

const lookupSchema = z.object({
  reference: z.string().trim().min(6, "Enter your Donation Reference or Receipt Number").max(64),
  email: z.string().trim().email("Enter the email address used during donation"),
  mobileLast4: z
    .string()
    .trim()
    .regex(/^\d{4}$/, "Enter the last 4 digits of your registered mobile number"),
});

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req.headers);
    if (!checkRateLimit(`receipt-lookup:${ip}`, 8, 60_000)) {
      return NextResponse.json(
        { error: "Too many lookup attempts. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = lookupSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid verification details." },
        { status: 400 }
      );
    }

    const { reference, email, mobileLast4 } = parsed.data;
    const normalizedRef = reference.toUpperCase();

    const donation = normalizedRef.startsWith("SUIF-RCT-")
      ? await getDonationByReceiptNumber(normalizedRef)
      : await getDonationByRef(normalizedRef);

    // Return uniform generic error to avoid leaking record existence
    const digitsOnly = donation?.mobile.replace(/\D/g, "") || "";
    const emailMatches = donation && donation.email.toLowerCase() === email.toLowerCase();
    const mobileMatches = donation && digitsOnly.endsWith(mobileLast4);

    if (!donation || !emailMatches || !mobileMatches) {
      return NextResponse.json(
        { error: "No matching verified donation record found for the supplied details." },
        { status: 404 }
      );
    }

    if (donation.status !== "paid" || !donation.receiptNumber) {
      return NextResponse.json(
        {
          error: `This transaction is currently marked '${donation.status}'. Receipts are only issued after verified successful payment.`,
        },
        { status: 400 }
      );
    }

    const receiptToken = createReceiptAccessToken(donation.donationRef, donation.receiptNumber);

    return NextResponse.json({
      donationRef: donation.donationRef,
      receiptNumber: donation.receiptNumber,
      donorName: donation.fullName,
      amountInr: donation.amountPaise / 100,
      purpose: donation.purpose,
      paidAt: donation.paidAt,
      downloadUrl: `/api/donations/receipt?ref=${encodeURIComponent(donation.donationRef)}&token=${encodeURIComponent(receiptToken)}`,
    });
  } catch (err) {
    console.error("Receipt lookup error:", err);
    return NextResponse.json({ error: "Unable to verify receipt lookup." }, { status: 500 });
  }
}
