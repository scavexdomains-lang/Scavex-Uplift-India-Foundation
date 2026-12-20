import { NextResponse } from "next/server";
import { z } from "zod";
import {
  clearAdminSessionCookie,
  createAdminSessionCookie,
  getAdminSession,
  verifyAdminCredentials,
} from "@/lib/auth";
import { writeAuditLog } from "@/lib/db";
import { checkRateLimit, getClientIp } from "@/lib/security";

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(4).max(200),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  return NextResponse.json({ authenticated: true, user: session });
}

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req.headers);
    if (!checkRateLimit(`admin-login:${ip}`, 8, 60_000)) {
      return NextResponse.json(
        { error: "Too many login attempts. Please wait a minute before trying again." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Enter valid administrator credentials." }, { status: 400 });
    }

    const valid = await verifyAdminCredentials(parsed.data.email, parsed.data.password);
    if (!valid) {
      await writeAuditLog({
        actor: parsed.data.email.toLowerCase(),
        action: "ADMIN_LOGIN_FAILED",
        entityType: "auth",
        entityId: ip,
        details: "Invalid credentials",
      });
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    await createAdminSessionCookie(parsed.data.email.toLowerCase());
    await writeAuditLog({
      actor: parsed.data.email.toLowerCase(),
      action: "ADMIN_LOGIN_SUCCESS",
      entityType: "auth",
      entityId: ip,
      details: "Session established",
    });

    return NextResponse.json({ authenticated: true, email: parsed.data.email.toLowerCase() });
  } catch (err) {
    console.error("Admin login error:", err);
    return NextResponse.json({ error: "Authentication error." }, { status: 500 });
  }
}

export async function DELETE() {
  const session = await getAdminSession();
  await clearAdminSessionCookie();
  if (session) {
    await writeAuditLog({
      actor: session.email,
      action: "ADMIN_LOGOUT",
      entityType: "auth",
      entityId: session.email,
    });
  }
  return NextResponse.json({ authenticated: false });
}
