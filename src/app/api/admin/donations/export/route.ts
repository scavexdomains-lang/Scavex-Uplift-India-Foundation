import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { listDonations, writeAuditLog } from "@/lib/db";
import { escapeCsvCell } from "@/lib/security";

export async function GET(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = new URL(req.url);
  const donations = await listDonations({
    search: url.searchParams.get("search") || undefined,
    status: url.searchParams.get("status") || undefined,
    purpose: url.searchParams.get("purpose") || undefined,
    fromDate: url.searchParams.get("fromDate") || undefined,
    toDate: url.searchParams.get("toDate") || undefined,
  });

  await writeAuditLog({
    actor: session.email,
    action: "ADMIN_DONATIONS_CSV_EXPORTED",
    entityType: "donation",
    entityId: `count:${donations.length}`,
    details: `Exported ${donations.length} donation records`,
  });

  const headers = [
    "Donation Reference",
    "Receipt Number",
    "Status",
    "Amount (INR)",
    "Currency",
    "Purpose",
    "Donor Type",
    "Full Name",
    "Email",
    "Mobile",
    "Country",
    "State",
    "City",
    "Postal Code",
    "Anonymous Display",
    "Razorpay Order ID",
    "Razorpay Payment ID",
    "Signature Verified",
    "Paid At",
    "Created At",
  ];

  const rows = donations.map((d) =>
    [
      d.donationRef,
      d.receiptNumber || "",
      d.status,
      (d.amountPaise / 100).toFixed(2),
      d.currency,
      d.purpose,
      d.donorType,
      d.fullName,
      d.email,
      d.mobile,
      d.country,
      d.state,
      d.city,
      d.postalCode || "",
      d.isAnonymous ? "Yes" : "No",
      d.razorpayOrderId,
      d.razorpayPaymentId || "",
      d.razorpaySignatureVerified ? "Yes" : "No",
      d.paidAt || "",
      d.createdAt,
    ]
      .map(escapeCsvCell)
      .join(",")
  );

  const csv = [headers.map(escapeCsvCell).join(","), ...rows].join("\n");

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="scavex-donations-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
