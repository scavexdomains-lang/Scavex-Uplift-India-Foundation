import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { listEnquiries, updateEnquiryStatus, writeAuditLog } from "@/lib/db";
import { sanitizeText } from "@/lib/security";

export async function GET(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const url = new URL(req.url);
  const enquiries = await listEnquiries(
    url.searchParams.get("category") || undefined,
    url.searchParams.get("status") || undefined
  );
  return NextResponse.json({ enquiries });
}

const updateSchema = z.object({
  id: z.number().int().positive(),
  status: z.enum(["Open", "In Progress", "Resolved", "Archived"]),
  adminNotes: z.string().max(1000).optional(),
});

export async function PATCH(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }
  const updated = await updateEnquiryStatus(
    parsed.data.id,
    parsed.data.status,
    parsed.data.adminNotes ? sanitizeText(parsed.data.adminNotes, 1000) : undefined
  );
  if (!updated) {
    return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
  }
  await writeAuditLog({
    actor: session.email,
    action: "ADMIN_ENQUIRY_UPDATED",
    entityType: "enquiry",
    entityId: updated.enquiryRef,
    details: `Status set to ${updated.status}`,
  });
  return NextResponse.json({ enquiry: updated });
}
