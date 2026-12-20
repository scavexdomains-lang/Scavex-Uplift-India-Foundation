import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { listDonations } from "@/lib/db";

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

  const totalPaidPaise = donations
    .filter((d) => d.status === "paid")
    .reduce((acc, d) => acc + d.amountPaise, 0);

  return NextResponse.json({ donations, totalPaidPaise });
}
