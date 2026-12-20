import { NextResponse } from "next/server";
import { z } from "zod";
import { DONATION_CATEGORIES } from "@/data/foundation";
import { createDonationOrderRecord, writeAuditLog } from "@/lib/db";
import { getRazorpayClient, isRazorpayConfigured } from "@/lib/razorpay";
import { checkRateLimit, generateReference, getClientIp, sanitizeText } from "@/lib/security";

const allowedPurposes = new Set<string>(DONATION_CATEGORIES.map((c) => c.title));

const createOrderSchema = z.object({
  amountInr: z.number().min(1, "Minimum contribution is INR 1").max(50000000, "Amount exceeds single online transaction limit"),
  purpose: z.string().min(2).max(120),
  donorType: z.enum(["Individual", "Organisation"]),
  fullName: z.string().trim().min(2, "Full name is required").max(120),
  email: z.string().trim().email("Valid email address is required").max(160),
  mobile: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{7,20}$/, "Valid mobile number is required"),
  country: z.string().trim().min(2, "Country is required").max(80),
  state: z.string().trim().min(2, "State is required").max(80),
  city: z.string().trim().min(2, "City is required").max(80),
  postalCode: z.string().trim().max(20).optional().or(z.literal("")),
  pan: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^$|^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, "Enter a valid 10-character PAN (e.g., ABCDE1234F)")
    .optional()
    .or(z.literal("")),
  address: z.string().trim().max(300).optional().or(z.literal("")),
  isAnonymous: z.boolean().default(false),
  privacyConsent: z.literal(true, {
    error: "Privacy Policy consent is required.",
  }),
  commsConsent: z.boolean().default(false),
  website: z.string().max(0).optional(), // honeypot
});

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req.headers);
    if (!checkRateLimit(`create-order:${ip}`, 15, 60_000)) {
      return NextResponse.json(
        { error: "Too many payment requests. Please wait a moment and try again." },
        { status: 429 }
      );
    }

    if (!isRazorpayConfigured()) {
      return NextResponse.json(
        {
          error:
            "Razorpay payment gateway credentials are not yet configured on this server. Please configure RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in environment variables before accepting live or test payments.",
          code: "GATEWAY_NOT_CONFIGURED",
        },
        { status: 503 }
      );
    }

    const rawBody = await req.json();
    const parsed = createOrderSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid donation form data." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    if (!allowedPurposes.has(data.purpose)) {
      return NextResponse.json({ error: "Selected donation purpose is not valid." }, { status: 400 });
    }

    const amountPaise = Math.round(data.amountInr * 100);
    if (!Number.isInteger(amountPaise) || amountPaise < 100) {
      return NextResponse.json({ error: "Minimum valid amount is ₹1." }, { status: 400 });
    }

    const donationRef = generateReference("SUIF-DON");
    const razorpay = getRazorpayClient();

    const order = await razorpay.orders.create({
      amount: amountPaise,
      currency: "INR",
      receipt: donationRef,
      payment_capture: true,
      notes: {
        donation_ref: donationRef,
        purpose: sanitizeText(data.purpose, 100),
        donor_type: data.donorType,
        is_anonymous: String(data.isAnonymous),
      },
    });

    await createDonationOrderRecord({
      donationRef,
      razorpayOrderId: order.id,
      amountPaise,
      currency: "INR",
      purpose: sanitizeText(data.purpose, 120),
      donorType: data.donorType,
      fullName: sanitizeText(data.fullName, 120),
      email: sanitizeText(data.email, 160).toLowerCase(),
      mobile: sanitizeText(data.mobile, 24),
      country: sanitizeText(data.country, 80),
      state: sanitizeText(data.state, 80),
      city: sanitizeText(data.city, 80),
      postalCode: data.postalCode ? sanitizeText(data.postalCode, 20) : null,
      pan: data.pan ? sanitizeText(data.pan.toUpperCase(), 10) : null,
      address: data.address ? sanitizeText(data.address, 300) : null,
      isAnonymous: data.isAnonymous,
      privacyConsent: true,
      commsConsent: data.commsConsent,
    });

    await writeAuditLog({
      actor: "donor_checkout",
      action: "DONATION_ORDER_CREATED",
      entityType: "donation",
      entityId: donationRef,
      details: `Order ${order.id} created for INR ${(amountPaise / 100).toFixed(2)}`,
    });

    return NextResponse.json({
      donationRef,
      orderId: order.id,
      amountPaise,
      currency: "INR",
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID,
      organisationName: "Scavex Uplift India Foundation",
      description: `Voluntary Contribution — ${data.purpose}`,
    });
  } catch (err) {
    console.error("Create donation order error:", err);
    return NextResponse.json(
      { error: "Unable to initiate payment order at this time. Please try again." },
      { status: 500 }
    );
  }
}
