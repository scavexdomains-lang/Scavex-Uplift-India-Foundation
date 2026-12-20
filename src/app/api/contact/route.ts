import { NextResponse } from "next/server";
import { z } from "zod";
import { createEnquiryRecord, writeAuditLog } from "@/lib/db";
import { checkRateLimit, generateReference, getClientIp, sanitizeText } from "@/lib/security";

const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required").max(120),
  email: z.string().trim().email("Valid email address is required").max(160),
  mobile: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{7,20}$/, "Valid mobile number is required"),
  organisation: z.string().trim().max(160).optional().or(z.literal("")),
  category: z.string().trim().min(2, "Enquiry category is required").max(80),
  subject: z.string().trim().min(3, "Subject is required").max(160),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(2500),
  privacyConsent: z.literal(true, {
    error: "Privacy Policy consent is required.",
  }),
  website: z.string().max(0).optional(), // honeypot
});

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req.headers);
    if (!checkRateLimit(`contact-submit:${ip}`, 10, 60_000)) {
      return NextResponse.json(
        { error: "Too many enquiry submissions. Please wait a moment." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid contact form details." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const enquiryRef = generateReference("SUIF-ENQ");

    await createEnquiryRecord({
      enquiryRef,
      fullName: sanitizeText(d.fullName, 120),
      email: sanitizeText(d.email, 160).toLowerCase(),
      mobile: sanitizeText(d.mobile, 24),
      organisation: d.organisation ? sanitizeText(d.organisation, 160) : null,
      category: sanitizeText(d.category, 80),
      subject: sanitizeText(d.subject, 160),
      message: sanitizeText(d.message, 2500),
      privacyConsent: true,
    });

    await writeAuditLog({
      actor: "public_visitor",
      action: "CONTACT_ENQUIRY_SUBMITTED",
      entityType: "enquiry",
      entityId: enquiryRef,
      details: `${sanitizeText(d.category, 60)} — ${sanitizeText(d.subject, 80)}`,
    });

    return NextResponse.json(
      {
        enquiryRef,
        message: "Thank you. Your enquiry has been logged for review by our team.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Contact enquiry error:", err);
    return NextResponse.json(
      { error: "Unable to record your enquiry right now. Please try again." },
      { status: 500 }
    );
  }
}
