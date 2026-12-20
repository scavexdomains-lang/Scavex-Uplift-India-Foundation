import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import crypto from "node:crypto";

const ADMIN_COOKIE_NAME = "scavex_admin_session";

export interface AdminSession {
  email: string;
  role: "admin";
}

function getSessionSecretKey(): Uint8Array {
  const secret =
    process.env.ADMIN_SESSION_SECRET ||
    process.env.RAZORPAY_KEY_SECRET ||
    "scavex-local-dev-admin-session-secret-change-in-production";
  return new TextEncoder().encode(secret);
}

export async function verifyAdminCredentials(email: string, password: string): Promise<boolean> {
  const configuredEmail = (process.env.ADMIN_EMAIL || "admin@scavexuplift.org").trim().toLowerCase();
  const normalizedEmail = email.trim().toLowerCase();

  // Timing-safe email comparison
  const emailMatch =
    normalizedEmail.length === configuredEmail.length &&
    crypto.timingSafeEqual(Buffer.from(normalizedEmail), Buffer.from(configuredEmail));

  if (!emailMatch) return false;

  const passwordHash = process.env.ADMIN_PASSWORD_HASH;
  if (passwordHash) {
    return bcrypt.compare(password, passwordHash);
  }

  const plainPassword = process.env.ADMIN_PASSWORD;
  if (plainPassword) {
    const a = Buffer.from(password);
    const b = Buffer.from(plainPassword);
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  }

  // Only allow local development fallback if NODE_ENV !== 'production'
  if (process.env.NODE_ENV !== "production") {
    return password === "ScavexAdmin@2026";
  }

  return false;
}

export async function createAdminSessionCookie(email: string): Promise<string> {
  const token = await new SignJWT({ email, role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(getSessionSecretKey());

  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 8 * 60 * 60,
  });

  return token;
}

export async function clearAdminSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE_NAME);
}

export async function getAdminSession(): Promise<AdminSession | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    if (!token) return null;
    const { payload } = await jwtVerify(token, getSessionSecretKey());
    if (payload.role !== "admin" || typeof payload.email !== "string") {
      return null;
    }
    return { email: payload.email, role: "admin" };
  } catch {
    return null;
  }
}
