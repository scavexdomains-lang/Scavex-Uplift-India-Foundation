import crypto from "node:crypto";

// Simple in-memory sliding-window rate limiter per IP/route (protects endpoints in single-instance & serverless warm containers)
const rateBucket = new Map<string, number[]>();

export function checkRateLimit(key: string, maxRequests = 20, windowMs = 60_000): boolean {
  const now = Date.now();
  const windowStart = now - windowMs;
  const timestamps = (rateBucket.get(key) || []).filter((t) => t > windowStart);

  if (timestamps.length >= maxRequests) {
    rateBucket.set(key, timestamps);
    return false;
  }

  timestamps.push(now);
  rateBucket.set(key, timestamps);

  // Prevent unbounded memory growth
  if (rateBucket.size > 5000) {
    const oldestKey = rateBucket.keys().next().value;
    if (oldestKey) rateBucket.delete(oldestKey);
  }
  return true;
}

export function getClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return headers.get("x-real-ip") || "unknown";
}

export function sanitizeText(value: unknown, maxLength = 500): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, maxLength);
}

export function generateReference(prefix: string): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randomPart = crypto.randomBytes(4).toString("hex").toUpperCase();
  return `${prefix}-${datePart}-${randomPart}`;
}

function getReceiptSecret(): string {
  return (
    process.env.RECEIPT_TOKEN_SECRET ||
    process.env.ADMIN_SESSION_SECRET ||
    process.env.RAZORPAY_KEY_SECRET ||
    "scavex-dev-only-receipt-secret-change-in-production"
  );
}

/**
 * Creates a signed token allowing a donor to download their verified receipt PDF
 * without exposing guessable sequential receipt IDs.
 */
export function createReceiptAccessToken(donationRef: string, receiptNumber: string): string {
  const exp = Date.now() + 7 * 24 * 60 * 60 * 1000; // 7 days
  const payload = `${donationRef}|${receiptNumber}|${exp}`;
  const sig = crypto.createHmac("sha256", getReceiptSecret()).update(payload).digest("hex");
  return Buffer.from(`${payload}|${sig}`).toString("base64url");
}

export function verifyReceiptAccessToken(
  token: string,
  expectedDonationRef?: string
): { valid: boolean; donationRef?: string; receiptNumber?: string } {
  try {
    const decoded = Buffer.from(token, "base64url").toString("utf8");
    const parts = decoded.split("|");
    if (parts.length !== 4) return { valid: false };
    const [donationRef, receiptNumber, expStr, sig] = parts;
    if (expectedDonationRef && donationRef !== expectedDonationRef) {
      return { valid: false };
    }
    const exp = Number(expStr);
    if (!Number.isFinite(exp) || Date.now() > exp) {
      return { valid: false };
    }
    const payload = `${donationRef}|${receiptNumber}|${expStr}`;
    const expectedSig = crypto
      .createHmac("sha256", getReceiptSecret())
      .update(payload)
      .digest("hex");
    const a = Buffer.from(sig, "utf8");
    const b = Buffer.from(expectedSig, "utf8");
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      return { valid: false };
    }
    return { valid: true, donationRef, receiptNumber };
  } catch {
    return { valid: false };
  }
}

export function escapeCsvCell(value: unknown): string {
  const str = String(value ?? "");
  // Prevent CSV formula injection
  const safe = /^[=+\-@]/.test(str) ? `'${str}` : str;
  if (/[",\n\r]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}
