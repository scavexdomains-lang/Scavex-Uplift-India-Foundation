import { NextResponse } from "next/server";
import { z } from "zod";
import { createVolunteerApplication, writeAuditLog } from "@/lib/db";
import { checkRateLimit, generateReference, getClientIp, sanitizeText } from "@/lib/security";

const volunteerSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required").max(120),
  email: z.string().trim().email("Valid email address is required").max(160),
  mobile: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{7,20}$/, "Valid mobile number is required"),
  country: z.string().trim().min(2, "Country is required").max(80),
  state: z.string().trim().min(2, "State is required").max(80),
  city: z.string().trim().min(2, "City is required").max(80),
  age: z
    .union([z.number().int().min(16).max(100), z.null(), z.undefined()])
    .optional(),
  occupation: z.string().trim().min(2, "Occupation is required").max(120),
  areaOfInterest: z.string().trim().min(2, "Area of interest is required").max(80),
  skillsExperience: z.string().trim().min(5, "Please briefly describe your skills or experience").max(1000),
  participationType: z.string().trim().min(2, "Preferred participation type is required").max(80),
  availability: z.string().trim().min(2, "Availability is required").max(160),
  introduction: z.string().trim().min(10, "Please share a short introduction").max(1500),
  privacyConsent: z.literal(true, {
    error: "You must consent to the Privacy Policy to submit your application.",
  }),
  website: z.string().max(0).optional(), // honeypot
});

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req.headers);
    if (!checkRateLimit(`volunteer-apply:${ip}`, 10, 60_000)) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a moment and try again." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = volunteerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid application details." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const applicationRef = generateReference("SUIF-VOL");

    await createVolunteerApplication({
      applicationRef,
      fullName: sanitizeText(d.fullName, 120),
      email: sanitizeText(d.email, 160).toLowerCase(),
      mobile: sanitizeText(d.mobile, 24),
      country: sanitizeText(d.country, 80),
      state: sanitizeText(d.state, 80),
      city: sanitizeText(d.city, 80),
      age: d.age ?? null,
      occupation: sanitizeText(d.occupation, 120),
      areaOfInterest: sanitizeText(d.areaOfInterest, 80),
      skillsExperience: sanitizeText(d.skillsExperience, 1000),
      participationType: sanitizeText(d.participationType, 80),
      availability: sanitizeText(d.availability, 160),
      introduction: sanitizeText(d.introduction, 1500),
      privacyConsent: true,
    });

    await writeAuditLog({
      actor: "public_applicant",
      action: "VOLUNTEER_APPLICATION_SUBMITTED",
      entityType: "volunteer",
      entityId: applicationRef,
      details: `${sanitizeText(d.participationType, 60)} — ${sanitizeText(d.areaOfInterest, 60)}`,
    });

    return NextResponse.json(
      {
        applicationRef,
        status: "Pending Review",
        message:
          "Your participation application has been recorded for administrative review. Submission does not imply automatic approval or office-bearer status.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Volunteer application error:", err);
    return NextResponse.json(
      { error: "Unable to submit application right now. Please try again." },
      { status: 500 }
    );
  }
}
