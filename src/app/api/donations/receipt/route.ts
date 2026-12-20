import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getDonationByRef, writeAuditLog } from "@/lib/db";
import { generateDonationReceiptPdf } from "@/lib/receipt";
import { verifyReceiptAccessToken } from "@/lib/security";

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const donationRef = url.searchParams.get("ref")?.trim() || "";
    const token = url.searchParams.get("token")?.trim() || "";

    if (!donationRef) {
      return NextResponse.json({ error: "Donation reference is required." }, { status: 400 });
    }

    const adminSession = await getAdminSession();
    const tokenCheck = token ? verifyReceiptAccessToken(token, donationRef) : { valid: false };

    if (!adminSession && !tokenCheck.valid) {
      return NextResponse.json(
        { error: "Unauthorized receipt access. Please verify your donation reference and contact details." },
        { status: 403 }
      );
    }

    const donation = await getDonationByRef(donationRef);
    if (!donation || donation.status !== "paid" || !donation.receiptNumber) {
      return NextResponse.json(
        { error: "Verified paid donation receipt not found." },
        { status: 404 }
      );
    }

    if (adminSession) {
      await writeAuditLog({
        actor: adminSession.email,
        action: "ADMIN_RECEIPT_DOWNLOADED",
        entityType: "donation",
        entityId: donation.donationRef,
        details: `Receipt ${donation.receiptNumber} downloaded`,
      });
    }

    const pdfBytes = await generateDonationReceiptPdf(donation);

    return new NextResponse(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="Scavex-Donation-Receipt-${donation.receiptNumber}.pdf"`,
        "Cache-Control": "no-store, max-age=0",
      },
    });
  } catch (err) {
    console.error("Receipt PDF generation error:", err);
    return NextResponse.json({ error: "Unable to generate receipt PDF." }, { status: 500 });
  }
}
