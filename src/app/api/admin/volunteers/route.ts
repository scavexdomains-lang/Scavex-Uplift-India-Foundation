import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { listVolunteers, updateVolunteerStatus, writeAuditLog } from "@/lib/db";
import { escapeCsvCell, sanitizeText } from "@/lib/security";

export async function GET(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = new URL(req.url);
  const search = url.searchParams.get("search") || undefined;
  const status = url.searchParams.get("status") || undefined;
  const format = url.searchParams.get("format");

  const volunteers = await listVolunteers(search, status);

  if (format === "csv") {
    await writeAuditLog({
      actor: session.email,
      action: "ADMIN_VOLUNTEERS_CSV_EXPORTED",
      entityType: "volunteer",
      entityId: `count:${volunteers.length}`,
    });
    const headers = [
      "Application Ref",
      "Status",
      "Full Name",
      "Email",
      "Mobile",
      "City",
      "State",
      "Country",
      "Participation Type",
      "Area of Interest",
      "Occupation",
      "Availability",
      "Submitted At",
    ];
    const rows = volunteers.map((v) =>
      [
        v.applicationRef,
        v.status,
        v.fullName,
        v.email,
        v.mobile,
        v.city,
        v.state,
        v.country,
        v.participationType,
        v.areaOfInterest,
        v.occupation,
        v.availability,
        v.createdAt,
      ]
        .map(escapeCsvCell)
        .join(",")
    );
    const csv = [headers.map(escapeCsvCell).join(","), ...rows].join("\n");
    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="scavex-volunteers-${new Date().toISOString().slice(0, 10)}.csv"`,
        "Cache-Control": "no-store",
      },
    });
  }

  return NextResponse.json({ volunteers });
}

const updateSchema = z.object({
  id: z.number().int().positive(),
  status: z.enum(["Pending Review", "Under Review", "Shortlisted", "Archived"]),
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
    return NextResponse.json({ error: "Invalid update payload." }, { status: 400 });
  }

  const updated = await updateVolunteerStatus(
    parsed.data.id,
    parsed.data.status,
    parsed.data.adminNotes ? sanitizeText(parsed.data.adminNotes, 1000) : undefined
  );
  if (!updated) {
    return NextResponse.json({ error: "Application not found." }, { status: 404 });
  }

  await writeAuditLog({
    actor: session.email,
    action: "ADMIN_VOLUNTEER_STATUS_UPDATED",
    entityType: "volunteer",
    entityId: updated.applicationRef,
    details: `Status set to ${updated.status}`,
  });

  return NextResponse.json({ volunteer: updated });
}
