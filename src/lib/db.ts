import fs from "node:fs";
import path from "node:path";
import { Pool } from "pg";

export type DonationStatus = "created" | "pending" | "paid" | "failed" | "cancelled";

export interface DonationRecord {
  id: number;
  donationRef: string;
  receiptNumber: string | null;
  razorpayOrderId: string;
  razorpayPaymentId: string | null;
  razorpaySignatureVerified: boolean;
  amountPaise: number;
  currency: string;
  purpose: string;
  donorType: "Individual" | "Organisation";
  fullName: string;
  email: string;
  mobile: string;
  country: string;
  state: string;
  city: string;
  postalCode: string | null;
  pan: string | null;
  address: string | null;
  isAnonymous: boolean;
  privacyConsent: boolean;
  commsConsent: boolean;
  status: DonationStatus;
  failureReason: string | null;
  paidAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface VolunteerRecord {
  id: number;
  applicationRef: string;
  fullName: string;
  email: string;
  mobile: string;
  country: string;
  state: string;
  city: string;
  age: number | null;
  occupation: string;
  areaOfInterest: string;
  skillsExperience: string;
  participationType: string;
  availability: string;
  introduction: string;
  privacyConsent: boolean;
  status: "Pending Review" | "Under Review" | "Shortlisted" | "Archived";
  adminNotes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface EnquiryRecord {
  id: number;
  enquiryRef: string;
  fullName: string;
  email: string;
  mobile: string;
  organisation: string | null;
  category: string;
  subject: string;
  message: string;
  privacyConsent: boolean;
  status: "Open" | "In Progress" | "Resolved" | "Archived";
  adminNotes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface GalleryItemRecord {
  id: number;
  title: string;
  category: string;
  caption: string;
  mediaUrl: string;
  mediaType: "image" | "video";
  isPublished: boolean;
  isRepresentative: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface AuditLogRecord {
  id: number;
  actor: string;
  action: string;
  entityType: string;
  entityId: string;
  details: string | null;
  createdAt: string;
}

interface SqliteDb {
  exec(sql: string): void;
  prepare(sql: string): {
    run(...params: unknown[]): { lastInsertRowid: number | bigint; changes: number };
    get(...params: unknown[]): Record<string, unknown> | undefined;
    all(...params: unknown[]): Record<string, unknown>[];
  };
}

let pgPool: Pool | null = null;
let sqliteDb: SqliteDb | null = null;
let schemaReadyPromise: Promise<void> | null = null;

function isPostgresEnabled(): boolean {
  return Boolean(process.env.DATABASE_URL || process.env.POSTGRES_URL);
}

function getPgPool(): Pool {
  if (!pgPool) {
    const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL;
    pgPool = new Pool({
      connectionString,
      ssl: connectionString?.includes("localhost") ? false : { rejectUnauthorized: false },
      max: 5,
    });
  }
  return pgPool;
}

async function getSqliteDb(): Promise<SqliteDb> {
  if (!sqliteDb) {
    const dataDir = path.join(process.cwd(), "data");
    fs.mkdirSync(dataDir, { recursive: true });
    const dbPath = path.join(dataDir, "scavex.db");
    // Dynamic import of Node's built-in sqlite (available in Node 22.5+/24)
    const { DatabaseSync } = await import("node:sqlite");
    const db = new DatabaseSync(dbPath) as unknown as SqliteDb;
    db.exec("PRAGMA journal_mode = WAL;");
    db.exec("PRAGMA foreign_keys = ON;");
    sqliteDb = db;
  }
  return sqliteDb;
}

async function initSchema(): Promise<void> {
  if (isPostgresEnabled()) {
    const pool = getPgPool();
    await pool.query(`
      CREATE TABLE IF NOT EXISTS donations (
        id SERIAL PRIMARY KEY,
        donation_ref TEXT UNIQUE NOT NULL,
        receipt_number TEXT UNIQUE,
        razorpay_order_id TEXT UNIQUE NOT NULL,
        razorpay_payment_id TEXT UNIQUE,
        razorpay_signature_verified BOOLEAN NOT NULL DEFAULT FALSE,
        amount_paise INTEGER NOT NULL,
        currency TEXT NOT NULL DEFAULT 'INR',
        purpose TEXT NOT NULL,
        donor_type TEXT NOT NULL,
        full_name TEXT NOT NULL,
        email TEXT NOT NULL,
        mobile TEXT NOT NULL,
        country TEXT NOT NULL,
        state TEXT NOT NULL,
        city TEXT NOT NULL,
        postal_code TEXT,
        pan TEXT,
        address TEXT,
        is_anonymous BOOLEAN NOT NULL DEFAULT FALSE,
        privacy_consent BOOLEAN NOT NULL DEFAULT TRUE,
        comms_consent BOOLEAN NOT NULL DEFAULT FALSE,
        status TEXT NOT NULL DEFAULT 'created',
        failure_reason TEXT,
        paid_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS donation_webhook_events (
        id SERIAL PRIMARY KEY,
        event_id TEXT UNIQUE NOT NULL,
        event_type TEXT NOT NULL,
        razorpay_order_id TEXT,
        razorpay_payment_id TEXT,
        payload_json TEXT NOT NULL,
        processed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS volunteers (
        id SERIAL PRIMARY KEY,
        application_ref TEXT UNIQUE NOT NULL,
        full_name TEXT NOT NULL,
        email TEXT NOT NULL,
        mobile TEXT NOT NULL,
        country TEXT NOT NULL,
        state TEXT NOT NULL,
        city TEXT NOT NULL,
        age INTEGER,
        occupation TEXT NOT NULL,
        area_of_interest TEXT NOT NULL,
        skills_experience TEXT NOT NULL,
        participation_type TEXT NOT NULL,
        availability TEXT NOT NULL,
        introduction TEXT NOT NULL,
        privacy_consent BOOLEAN NOT NULL DEFAULT TRUE,
        status TEXT NOT NULL DEFAULT 'Pending Review',
        admin_notes TEXT,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS enquiries (
        id SERIAL PRIMARY KEY,
        enquiry_ref TEXT UNIQUE NOT NULL,
        full_name TEXT NOT NULL,
        email TEXT NOT NULL,
        mobile TEXT NOT NULL,
        organisation TEXT,
        category TEXT NOT NULL,
        subject TEXT NOT NULL,
        message TEXT NOT NULL,
        privacy_consent BOOLEAN NOT NULL DEFAULT TRUE,
        status TEXT NOT NULL DEFAULT 'Open',
        admin_notes TEXT,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS gallery_items (
        id SERIAL PRIMARY KEY,
        title TEXT NOT NULL,
        category TEXT NOT NULL,
        caption TEXT NOT NULL,
        media_url TEXT NOT NULL,
        media_type TEXT NOT NULL DEFAULT 'image',
        is_published BOOLEAN NOT NULL DEFAULT TRUE,
        is_representative BOOLEAN NOT NULL DEFAULT FALSE,
        sort_order INTEGER NOT NULL DEFAULT 0,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS audit_logs (
        id SERIAL PRIMARY KEY,
        actor TEXT NOT NULL,
        action TEXT NOT NULL,
        entity_type TEXT NOT NULL,
        entity_id TEXT NOT NULL,
        details TEXT,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);
  } else {
    const db = await getSqliteDb();
    db.exec(`
      CREATE TABLE IF NOT EXISTS donations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        donation_ref TEXT UNIQUE NOT NULL,
        receipt_number TEXT UNIQUE,
        razorpay_order_id TEXT UNIQUE NOT NULL,
        razorpay_payment_id TEXT UNIQUE,
        razorpay_signature_verified INTEGER NOT NULL DEFAULT 0,
        amount_paise INTEGER NOT NULL,
        currency TEXT NOT NULL DEFAULT 'INR',
        purpose TEXT NOT NULL,
        donor_type TEXT NOT NULL,
        full_name TEXT NOT NULL,
        email TEXT NOT NULL,
        mobile TEXT NOT NULL,
        country TEXT NOT NULL,
        state TEXT NOT NULL,
        city TEXT NOT NULL,
        postal_code TEXT,
        pan TEXT,
        address TEXT,
        is_anonymous INTEGER NOT NULL DEFAULT 0,
        privacy_consent INTEGER NOT NULL DEFAULT 1,
        comms_consent INTEGER NOT NULL DEFAULT 0,
        status TEXT NOT NULL DEFAULT 'created',
        failure_reason TEXT,
        paid_at TEXT,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now'))
      );

      CREATE TABLE IF NOT EXISTS donation_webhook_events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        event_id TEXT UNIQUE NOT NULL,
        event_type TEXT NOT NULL,
        razorpay_order_id TEXT,
        razorpay_payment_id TEXT,
        payload_json TEXT NOT NULL,
        processed_at TEXT NOT NULL DEFAULT (datetime('now'))
      );

      CREATE TABLE IF NOT EXISTS volunteers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        application_ref TEXT UNIQUE NOT NULL,
        full_name TEXT NOT NULL,
        email TEXT NOT NULL,
        mobile TEXT NOT NULL,
        country TEXT NOT NULL,
        state TEXT NOT NULL,
        city TEXT NOT NULL,
        age INTEGER,
        occupation TEXT NOT NULL,
        area_of_interest TEXT NOT NULL,
        skills_experience TEXT NOT NULL,
        participation_type TEXT NOT NULL,
        availability TEXT NOT NULL,
        introduction TEXT NOT NULL,
        privacy_consent INTEGER NOT NULL DEFAULT 1,
        status TEXT NOT NULL DEFAULT 'Pending Review',
        admin_notes TEXT,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now'))
      );

      CREATE TABLE IF NOT EXISTS enquiries (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        enquiry_ref TEXT UNIQUE NOT NULL,
        full_name TEXT NOT NULL,
        email TEXT NOT NULL,
        mobile TEXT NOT NULL,
        organisation TEXT,
        category TEXT NOT NULL,
        subject TEXT NOT NULL,
        message TEXT NOT NULL,
        privacy_consent INTEGER NOT NULL DEFAULT 1,
        status TEXT NOT NULL DEFAULT 'Open',
        admin_notes TEXT,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now'))
      );

      CREATE TABLE IF NOT EXISTS gallery_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        category TEXT NOT NULL,
        caption TEXT NOT NULL,
        media_url TEXT NOT NULL,
        media_type TEXT NOT NULL DEFAULT 'image',
        is_published INTEGER NOT NULL DEFAULT 1,
        is_representative INTEGER NOT NULL DEFAULT 0,
        sort_order INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now'))
      );

      CREATE TABLE IF NOT EXISTS audit_logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        actor TEXT NOT NULL,
        action TEXT NOT NULL,
        entity_type TEXT NOT NULL,
        entity_id TEXT NOT NULL,
        details TEXT,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      );
    `);
  }
}

export async function ensureDb(): Promise<void> {
  if (!schemaReadyPromise) {
    schemaReadyPromise = initSchema().catch((err) => {
      schemaReadyPromise = null;
      throw err;
    });
  }
  await schemaReadyPromise;
}

function toIsoString(val: unknown): string {
  if (!val) return new Date().toISOString();
  if (val instanceof Date) return val.toISOString();
  const s = String(val);
  // Normalize SQLite 'YYYY-MM-DD HH:MM:SS' to ISO
  if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(s)) {
    return s.replace(" ", "T") + "Z";
  }
  return s;
}

function mapDonationRow(r: Record<string, unknown>): DonationRecord {
  return {
    id: Number(r.id),
    donationRef: String(r.donation_ref),
    receiptNumber: r.receipt_number ? String(r.receipt_number) : null,
    razorpayOrderId: String(r.razorpay_order_id),
    razorpayPaymentId: r.razorpay_payment_id ? String(r.razorpay_payment_id) : null,
    razorpaySignatureVerified: Boolean(r.razorpay_signature_verified),
    amountPaise: Number(r.amount_paise),
    currency: String(r.currency),
    purpose: String(r.purpose),
    donorType: (r.donor_type === "Organisation" ? "Organisation" : "Individual"),
    fullName: String(r.full_name),
    email: String(r.email),
    mobile: String(r.mobile),
    country: String(r.country),
    state: String(r.state),
    city: String(r.city),
    postalCode: r.postal_code ? String(r.postal_code) : null,
    pan: r.pan ? String(r.pan) : null,
    address: r.address ? String(r.address) : null,
    isAnonymous: Boolean(r.is_anonymous),
    privacyConsent: Boolean(r.privacy_consent),
    commsConsent: Boolean(r.comms_consent),
    status: String(r.status) as DonationStatus,
    failureReason: r.failure_reason ? String(r.failure_reason) : null,
    paidAt: r.paid_at ? toIsoString(r.paid_at) : null,
    createdAt: toIsoString(r.created_at),
    updatedAt: toIsoString(r.updated_at),
  };
}

function mapVolunteerRow(r: Record<string, unknown>): VolunteerRecord {
  return {
    id: Number(r.id),
    applicationRef: String(r.application_ref),
    fullName: String(r.full_name),
    email: String(r.email),
    mobile: String(r.mobile),
    country: String(r.country),
    state: String(r.state),
    city: String(r.city),
    age: r.age !== null && r.age !== undefined ? Number(r.age) : null,
    occupation: String(r.occupation),
    areaOfInterest: String(r.area_of_interest),
    skillsExperience: String(r.skills_experience),
    participationType: String(r.participation_type),
    availability: String(r.availability),
    introduction: String(r.introduction),
    privacyConsent: Boolean(r.privacy_consent),
    status: String(r.status) as VolunteerRecord["status"],
    adminNotes: r.admin_notes ? String(r.admin_notes) : null,
    createdAt: toIsoString(r.created_at),
    updatedAt: toIsoString(r.updated_at),
  };
}

function mapEnquiryRow(r: Record<string, unknown>): EnquiryRecord {
  return {
    id: Number(r.id),
    enquiryRef: String(r.enquiry_ref),
    fullName: String(r.full_name),
    email: String(r.email),
    mobile: String(r.mobile),
    organisation: r.organisation ? String(r.organisation) : null,
    category: String(r.category),
    subject: String(r.subject),
    message: String(r.message),
    privacyConsent: Boolean(r.privacy_consent),
    status: String(r.status) as EnquiryRecord["status"],
    adminNotes: r.admin_notes ? String(r.admin_notes) : null,
    createdAt: toIsoString(r.created_at),
    updatedAt: toIsoString(r.updated_at),
  };
}

function mapGalleryRow(r: Record<string, unknown>): GalleryItemRecord {
  return {
    id: Number(r.id),
    title: String(r.title),
    category: String(r.category),
    caption: String(r.caption),
    mediaUrl: String(r.media_url),
    mediaType: r.media_type === "video" ? "video" : "image",
    isPublished: Boolean(r.is_published),
    isRepresentative: Boolean(r.is_representative),
    sortOrder: Number(r.sort_order || 0),
    createdAt: toIsoString(r.created_at),
    updatedAt: toIsoString(r.updated_at),
  };
}

function mapAuditRow(r: Record<string, unknown>): AuditLogRecord {
  return {
    id: Number(r.id),
    actor: String(r.actor),
    action: String(r.action),
    entityType: String(r.entity_type),
    entityId: String(r.entity_id),
    details: r.details ? String(r.details) : null,
    createdAt: toIsoString(r.created_at),
  };
}

// =============================================================================
// DONATION OPERATIONS
// =============================================================================

export async function createDonationOrderRecord(input: {
  donationRef: string;
  razorpayOrderId: string;
  amountPaise: number;
  currency: string;
  purpose: string;
  donorType: "Individual" | "Organisation";
  fullName: string;
  email: string;
  mobile: string;
  country: string;
  state: string;
  city: string;
  postalCode?: string | null;
  pan?: string | null;
  address?: string | null;
  isAnonymous: boolean;
  privacyConsent: boolean;
  commsConsent: boolean;
}): Promise<DonationRecord> {
  await ensureDb();
  if (isPostgresEnabled()) {
    const pool = getPgPool();
    const res = await pool.query(
      `INSERT INTO donations (
        donation_ref, razorpay_order_id, amount_paise, currency, purpose,
        donor_type, full_name, email, mobile, country, state, city,
        postal_code, pan, address, is_anonymous, privacy_consent, comms_consent, status
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,'created')
      RETURNING *`,
      [
        input.donationRef,
        input.razorpayOrderId,
        input.amountPaise,
        input.currency,
        input.purpose,
        input.donorType,
        input.fullName,
        input.email,
        input.mobile,
        input.country,
        input.state,
        input.city,
        input.postalCode || null,
        input.pan || null,
        input.address || null,
        input.isAnonymous,
        input.privacyConsent,
        input.commsConsent,
      ]
    );
    return mapDonationRow(res.rows[0]);
  }

  const db = await getSqliteDb();
  const info = db
    .prepare(
      `INSERT INTO donations (
        donation_ref, razorpay_order_id, amount_paise, currency, purpose,
        donor_type, full_name, email, mobile, country, state, city,
        postal_code, pan, address, is_anonymous, privacy_consent, comms_consent, status
      ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?, 'created')`
    )
    .run(
      input.donationRef,
      input.razorpayOrderId,
      input.amountPaise,
      input.currency,
      input.purpose,
      input.donorType,
      input.fullName,
      input.email,
      input.mobile,
      input.country,
      input.state,
      input.city,
      input.postalCode || null,
      input.pan || null,
      input.address || null,
      input.isAnonymous ? 1 : 0,
      input.privacyConsent ? 1 : 0,
      input.commsConsent ? 1 : 0
    );
  const row = db.prepare("SELECT * FROM donations WHERE id = ?").get(Number(info.lastInsertRowid));
  return mapDonationRow(row!);
}

export async function getDonationByOrderId(orderId: string): Promise<DonationRecord | null> {
  await ensureDb();
  if (isPostgresEnabled()) {
    const res = await getPgPool().query("SELECT * FROM donations WHERE razorpay_order_id = $1", [orderId]);
    return res.rows[0] ? mapDonationRow(res.rows[0]) : null;
  }
  const db = await getSqliteDb();
  const row = db.prepare("SELECT * FROM donations WHERE razorpay_order_id = ?").get(orderId);
  return row ? mapDonationRow(row) : null;
}

export async function getDonationByRef(donationRef: string): Promise<DonationRecord | null> {
  await ensureDb();
  if (isPostgresEnabled()) {
    const res = await getPgPool().query("SELECT * FROM donations WHERE donation_ref = $1", [donationRef]);
    return res.rows[0] ? mapDonationRow(res.rows[0]) : null;
  }
  const db = await getSqliteDb();
  const row = db.prepare("SELECT * FROM donations WHERE donation_ref = ?").get(donationRef);
  return row ? mapDonationRow(row) : null;
}

export async function getDonationByReceiptNumber(receiptNumber: string): Promise<DonationRecord | null> {
  await ensureDb();
  if (isPostgresEnabled()) {
    const res = await getPgPool().query("SELECT * FROM donations WHERE receipt_number = $1", [receiptNumber]);
    return res.rows[0] ? mapDonationRow(res.rows[0]) : null;
  }
  const db = await getSqliteDb();
  const row = db.prepare("SELECT * FROM donations WHERE receipt_number = ?").get(receiptNumber);
  return row ? mapDonationRow(row) : null;
}

export async function markDonationPaid(input: {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  receiptNumber: string;
  signatureVerified: boolean;
}): Promise<DonationRecord | null> {
  await ensureDb();
  const paidAt = new Date().toISOString();

  if (isPostgresEnabled()) {
    const pool = getPgPool();
    // Idempotent: if already paid with same payment id, return existing without regenerating receipt number
    const existing = await getDonationByOrderId(input.razorpayOrderId);
    if (!existing) return null;
    if (existing.status === "paid" && existing.receiptNumber) {
      return existing;
    }
    const res = await pool.query(
      `UPDATE donations
       SET razorpay_payment_id = $1,
           razorpay_signature_verified = $2,
           receipt_number = COALESCE(receipt_number, $3),
           status = 'paid',
           failure_reason = NULL,
           paid_at = COALESCE(paid_at, $4),
           updated_at = NOW()
       WHERE razorpay_order_id = $5
       RETURNING *`,
      [
        input.razorpayPaymentId,
        input.signatureVerified,
        input.receiptNumber,
        paidAt,
        input.razorpayOrderId,
      ]
    );
    return res.rows[0] ? mapDonationRow(res.rows[0]) : null;
  }

  const db = await getSqliteDb();
  const existing = await getDonationByOrderId(input.razorpayOrderId);
  if (!existing) return null;
  if (existing.status === "paid" && existing.receiptNumber) {
    return existing;
  }
  db.prepare(
    `UPDATE donations
     SET razorpay_payment_id = ?,
         razorpay_signature_verified = ?,
         receipt_number = COALESCE(receipt_number, ?),
         status = 'paid',
         failure_reason = NULL,
         paid_at = COALESCE(paid_at, ?),
         updated_at = datetime('now')
     WHERE razorpay_order_id = ?`
  ).run(
    input.razorpayPaymentId,
    input.signatureVerified ? 1 : 0,
    input.receiptNumber,
    paidAt,
    input.razorpayOrderId
  );
  return getDonationByOrderId(input.razorpayOrderId);
}

export async function updateDonationStatus(input: {
  razorpayOrderId: string;
  status: DonationStatus;
  razorpayPaymentId?: string | null;
  failureReason?: string | null;
}): Promise<DonationRecord | null> {
  await ensureDb();
  // Never downgrade an already verified paid donation
  const existing = await getDonationByOrderId(input.razorpayOrderId);
  if (!existing) return null;
  if (existing.status === "paid" && input.status !== "paid") {
    return existing;
  }

  if (isPostgresEnabled()) {
    const res = await getPgPool().query(
      `UPDATE donations
       SET status = $1,
           razorpay_payment_id = COALESCE($2, razorpay_payment_id),
           failure_reason = $3,
           updated_at = NOW()
       WHERE razorpay_order_id = $4
       RETURNING *`,
      [input.status, input.razorpayPaymentId || null, input.failureReason || null, input.razorpayOrderId]
    );
    return res.rows[0] ? mapDonationRow(res.rows[0]) : null;
  }

  const db = await getSqliteDb();
  db.prepare(
    `UPDATE donations
     SET status = ?,
         razorpay_payment_id = COALESCE(?, razorpay_payment_id),
         failure_reason = ?,
         updated_at = datetime('now')
     WHERE razorpay_order_id = ?`
  ).run(input.status, input.razorpayPaymentId || null, input.failureReason || null, input.razorpayOrderId);
  return getDonationByOrderId(input.razorpayOrderId);
}

export async function recordWebhookEventIfNew(input: {
  eventId: string;
  eventType: string;
  orderId?: string | null;
  paymentId?: string | null;
  payloadJson: string;
}): Promise<boolean> {
  await ensureDb();
  if (isPostgresEnabled()) {
    const res = await getPgPool().query(
      `INSERT INTO donation_webhook_events (event_id, event_type, razorpay_order_id, razorpay_payment_id, payload_json)
       VALUES ($1,$2,$3,$4,$5)
       ON CONFLICT (event_id) DO NOTHING
       RETURNING id`,
      [input.eventId, input.eventType, input.orderId || null, input.paymentId || null, input.payloadJson]
    );
    return res.rowCount === 1;
  }
  const db = await getSqliteDb();
  const existing = db.prepare("SELECT id FROM donation_webhook_events WHERE event_id = ?").get(input.eventId);
  if (existing) return false;
  db.prepare(
    `INSERT INTO donation_webhook_events (event_id, event_type, razorpay_order_id, razorpay_payment_id, payload_json)
     VALUES (?,?,?,?,?)`
  ).run(input.eventId, input.eventType, input.orderId || null, input.paymentId || null, input.payloadJson);
  return true;
}

export async function listDonations(filters?: {
  search?: string;
  status?: string;
  purpose?: string;
  fromDate?: string;
  toDate?: string;
}): Promise<DonationRecord[]> {
  await ensureDb();
  const clauses: string[] = [];
  const params: unknown[] = [];
  let idx = 1;
  const p = () => (isPostgresEnabled() ? `$${idx++}` : "?");

  if (filters?.status && filters.status !== "all") {
    clauses.push(`status = ${p()}`);
    params.push(filters.status);
  }
  if (filters?.purpose && filters.purpose !== "all") {
    clauses.push(`purpose = ${p()}`);
    params.push(filters.purpose);
  }
  if (filters?.fromDate) {
    clauses.push(`created_at >= ${p()}`);
    params.push(filters.fromDate);
  }
  if (filters?.toDate) {
    clauses.push(`created_at <= ${p()}`);
    params.push(`${filters.toDate}T23:59:59Z`);
  }
  if (filters?.search) {
    const q = `%${filters.search.trim().toLowerCase()}%`;
    if (isPostgresEnabled()) {
      clauses.push(
        `(LOWER(full_name) LIKE ${p()} OR LOWER(COALESCE(receipt_number,'')) LIKE ${p()} OR LOWER(COALESCE(razorpay_payment_id,'')) LIKE ${p()} OR LOWER(donation_ref) LIKE ${p()})`
      );
    } else {
      clauses.push(
        `(LOWER(full_name) LIKE ${p()} OR LOWER(COALESCE(receipt_number,'')) LIKE ${p()} OR LOWER(COALESCE(razorpay_payment_id,'')) LIKE ${p()} OR LOWER(donation_ref) LIKE ${p()})`
      );
    }
    params.push(q, q, q, q);
  }

  const where = clauses.length > 0 ? `WHERE ${clauses.join(" AND ")}` : "";
  const sql = `SELECT * FROM donations ${where} ORDER BY created_at DESC LIMIT 500`;

  if (isPostgresEnabled()) {
    const res = await getPgPool().query(sql, params);
    return res.rows.map(mapDonationRow);
  }
  const db = await getSqliteDb();
  const rows = db.prepare(sql).all(...params);
  return rows.map(mapDonationRow);
}

// =============================================================================
// VOLUNTEER OPERATIONS
// =============================================================================

export async function createVolunteerApplication(input: {
  applicationRef: string;
  fullName: string;
  email: string;
  mobile: string;
  country: string;
  state: string;
  city: string;
  age?: number | null;
  occupation: string;
  areaOfInterest: string;
  skillsExperience: string;
  participationType: string;
  availability: string;
  introduction: string;
  privacyConsent: boolean;
}): Promise<VolunteerRecord> {
  await ensureDb();
  if (isPostgresEnabled()) {
    const res = await getPgPool().query(
      `INSERT INTO volunteers (
        application_ref, full_name, email, mobile, country, state, city,
        age, occupation, area_of_interest, skills_experience, participation_type,
        availability, introduction, privacy_consent, status
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,'Pending Review')
      RETURNING *`,
      [
        input.applicationRef,
        input.fullName,
        input.email,
        input.mobile,
        input.country,
        input.state,
        input.city,
        input.age ?? null,
        input.occupation,
        input.areaOfInterest,
        input.skillsExperience,
        input.participationType,
        input.availability,
        input.introduction,
        input.privacyConsent,
      ]
    );
    return mapVolunteerRow(res.rows[0]);
  }
  const db = await getSqliteDb();
  const info = db
    .prepare(
      `INSERT INTO volunteers (
        application_ref, full_name, email, mobile, country, state, city,
        age, occupation, area_of_interest, skills_experience, participation_type,
        availability, introduction, privacy_consent, status
      ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,'Pending Review')`
    )
    .run(
      input.applicationRef,
      input.fullName,
      input.email,
      input.mobile,
      input.country,
      input.state,
      input.city,
      input.age ?? null,
      input.occupation,
      input.areaOfInterest,
      input.skillsExperience,
      input.participationType,
      input.availability,
      input.introduction,
      input.privacyConsent ? 1 : 0
    );
  const row = db.prepare("SELECT * FROM volunteers WHERE id = ?").get(Number(info.lastInsertRowid));
  return mapVolunteerRow(row!);
}

export async function listVolunteers(search?: string, status?: string): Promise<VolunteerRecord[]> {
  await ensureDb();
  const clauses: string[] = [];
  const params: unknown[] = [];
  let idx = 1;
  const p = () => (isPostgresEnabled() ? `$${idx++}` : "?");

  if (status && status !== "all") {
    clauses.push(`status = ${p()}`);
    params.push(status);
  }
  if (search) {
    const q = `%${search.trim().toLowerCase()}%`;
    clauses.push(
      `(LOWER(full_name) LIKE ${p()} OR LOWER(email) LIKE ${p()} OR LOWER(application_ref) LIKE ${p()} OR LOWER(area_of_interest) LIKE ${p()})`
    );
    params.push(q, q, q, q);
  }
  const where = clauses.length > 0 ? `WHERE ${clauses.join(" AND ")}` : "";
  const sql = `SELECT * FROM volunteers ${where} ORDER BY created_at DESC LIMIT 500`;
  if (isPostgresEnabled()) {
    const res = await getPgPool().query(sql, params);
    return res.rows.map(mapVolunteerRow);
  }
  const db = await getSqliteDb();
  return db.prepare(sql).all(...params).map(mapVolunteerRow);
}

export async function updateVolunteerStatus(
  id: number,
  status: VolunteerRecord["status"],
  adminNotes?: string | null
): Promise<VolunteerRecord | null> {
  await ensureDb();
  if (isPostgresEnabled()) {
    const res = await getPgPool().query(
      `UPDATE volunteers SET status = $1, admin_notes = COALESCE($2, admin_notes), updated_at = NOW() WHERE id = $3 RETURNING *`,
      [status, adminNotes ?? null, id]
    );
    return res.rows[0] ? mapVolunteerRow(res.rows[0]) : null;
  }
  const db = await getSqliteDb();
  db.prepare(
    `UPDATE volunteers SET status = ?, admin_notes = COALESCE(?, admin_notes), updated_at = datetime('now') WHERE id = ?`
  ).run(status, adminNotes ?? null, id);
  const row = db.prepare("SELECT * FROM volunteers WHERE id = ?").get(id);
  return row ? mapVolunteerRow(row) : null;
}

// =============================================================================
// ENQUIRY OPERATIONS
// =============================================================================

export async function createEnquiryRecord(input: {
  enquiryRef: string;
  fullName: string;
  email: string;
  mobile: string;
  organisation?: string | null;
  category: string;
  subject: string;
  message: string;
  privacyConsent: boolean;
}): Promise<EnquiryRecord> {
  await ensureDb();
  if (isPostgresEnabled()) {
    const res = await getPgPool().query(
      `INSERT INTO enquiries (
        enquiry_ref, full_name, email, mobile, organisation, category, subject, message, privacy_consent, status
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,'Open')
      RETURNING *`,
      [
        input.enquiryRef,
        input.fullName,
        input.email,
        input.mobile,
        input.organisation || null,
        input.category,
        input.subject,
        input.message,
        input.privacyConsent,
      ]
    );
    return mapEnquiryRow(res.rows[0]);
  }
  const db = await getSqliteDb();
  const info = db
    .prepare(
      `INSERT INTO enquiries (
        enquiry_ref, full_name, email, mobile, organisation, category, subject, message, privacy_consent, status
      ) VALUES (?,?,?,?,?,?,?,?,?,'Open')`
    )
    .run(
      input.enquiryRef,
      input.fullName,
      input.email,
      input.mobile,
      input.organisation || null,
      input.category,
      input.subject,
      input.message,
      input.privacyConsent ? 1 : 0
    );
  const row = db.prepare("SELECT * FROM enquiries WHERE id = ?").get(Number(info.lastInsertRowid));
  return mapEnquiryRow(row!);
}

export async function listEnquiries(category?: string, status?: string): Promise<EnquiryRecord[]> {
  await ensureDb();
  const clauses: string[] = [];
  const params: unknown[] = [];
  let idx = 1;
  const p = () => (isPostgresEnabled() ? `$${idx++}` : "?");

  if (category && category !== "all") {
    clauses.push(`category = ${p()}`);
    params.push(category);
  }
  if (status && status !== "all") {
    clauses.push(`status = ${p()}`);
    params.push(status);
  }
  const where = clauses.length > 0 ? `WHERE ${clauses.join(" AND ")}` : "";
  const sql = `SELECT * FROM enquiries ${where} ORDER BY created_at DESC LIMIT 500`;
  if (isPostgresEnabled()) {
    const res = await getPgPool().query(sql, params);
    return res.rows.map(mapEnquiryRow);
  }
  const db = await getSqliteDb();
  return db.prepare(sql).all(...params).map(mapEnquiryRow);
}

export async function updateEnquiryStatus(
  id: number,
  status: EnquiryRecord["status"],
  adminNotes?: string | null
): Promise<EnquiryRecord | null> {
  await ensureDb();
  if (isPostgresEnabled()) {
    const res = await getPgPool().query(
      `UPDATE enquiries SET status = $1, admin_notes = COALESCE($2, admin_notes), updated_at = NOW() WHERE id = $3 RETURNING *`,
      [status, adminNotes ?? null, id]
    );
    return res.rows[0] ? mapEnquiryRow(res.rows[0]) : null;
  }
  const db = await getSqliteDb();
  db.prepare(
    `UPDATE enquiries SET status = ?, admin_notes = COALESCE(?, admin_notes), updated_at = datetime('now') WHERE id = ?`
  ).run(status, adminNotes ?? null, id);
  const row = db.prepare("SELECT * FROM enquiries WHERE id = ?").get(id);
  return row ? mapEnquiryRow(row) : null;
}

// =============================================================================
// GALLERY OPERATIONS
// =============================================================================

export async function listGalleryItems(onlyPublished = true): Promise<GalleryItemRecord[]> {
  await ensureDb();
  const where = onlyPublished ? "WHERE is_published = TRUE" : "";
  const sqliteWhere = onlyPublished ? "WHERE is_published = 1" : "";
  if (isPostgresEnabled()) {
    const res = await getPgPool().query(
      `SELECT * FROM gallery_items ${where} ORDER BY sort_order ASC, created_at DESC`
    );
    return res.rows.map(mapGalleryRow);
  }
  const db = await getSqliteDb();
  return db
    .prepare(`SELECT * FROM gallery_items ${sqliteWhere} ORDER BY sort_order ASC, created_at DESC`)
    .all()
    .map(mapGalleryRow);
}

export async function createGalleryItem(input: {
  title: string;
  category: string;
  caption: string;
  mediaUrl: string;
  mediaType: "image" | "video";
  isPublished: boolean;
  isRepresentative: boolean;
}): Promise<GalleryItemRecord> {
  await ensureDb();
  if (isPostgresEnabled()) {
    const res = await getPgPool().query(
      `INSERT INTO gallery_items (title, category, caption, media_url, media_type, is_published, is_representative)
       VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
      [
        input.title,
        input.category,
        input.caption,
        input.mediaUrl,
        input.mediaType,
        input.isPublished,
        input.isRepresentative,
      ]
    );
    return mapGalleryRow(res.rows[0]);
  }
  const db = await getSqliteDb();
  const info = db
    .prepare(
      `INSERT INTO gallery_items (title, category, caption, media_url, media_type, is_published, is_representative)
       VALUES (?,?,?,?,?,?,?)`
    )
    .run(
      input.title,
      input.category,
      input.caption,
      input.mediaUrl,
      input.mediaType,
      input.isPublished ? 1 : 0,
      input.isRepresentative ? 1 : 0
    );
  const row = db.prepare("SELECT * FROM gallery_items WHERE id = ?").get(Number(info.lastInsertRowid));
  return mapGalleryRow(row!);
}

export async function updateGalleryItem(
  id: number,
  input: Partial<{
    title: string;
    category: string;
    caption: string;
    isPublished: boolean;
  }>
): Promise<GalleryItemRecord | null> {
  await ensureDb();
  if (isPostgresEnabled()) {
    const res = await getPgPool().query(
      `UPDATE gallery_items
       SET title = COALESCE($1, title),
           category = COALESCE($2, category),
           caption = COALESCE($3, caption),
           is_published = COALESCE($4, is_published),
           updated_at = NOW()
       WHERE id = $5 RETURNING *`,
      [input.title ?? null, input.category ?? null, input.caption ?? null, input.isPublished ?? null, id]
    );
    return res.rows[0] ? mapGalleryRow(res.rows[0]) : null;
  }
  const db = await getSqliteDb();
  db.prepare(
    `UPDATE gallery_items
     SET title = COALESCE(?, title),
         category = COALESCE(?, category),
         caption = COALESCE(?, caption),
         is_published = COALESCE(?, is_published),
         updated_at = datetime('now')
     WHERE id = ?`
  ).run(
    input.title ?? null,
    input.category ?? null,
    input.caption ?? null,
    input.isPublished === undefined ? null : input.isPublished ? 1 : 0,
    id
  );
  const row = db.prepare("SELECT * FROM gallery_items WHERE id = ?").get(id);
  return row ? mapGalleryRow(row) : null;
}

export async function deleteGalleryItem(id: number): Promise<boolean> {
  await ensureDb();
  if (isPostgresEnabled()) {
    const res = await getPgPool().query("DELETE FROM gallery_items WHERE id = $1", [id]);
    return (res.rowCount || 0) > 0;
  }
  const db = await getSqliteDb();
  const res = db.prepare("DELETE FROM gallery_items WHERE id = ?").run(id);
  return res.changes > 0;
}

// =============================================================================
// AUDIT LOGS & OVERVIEW STATS
// =============================================================================

export async function writeAuditLog(input: {
  actor: string;
  action: string;
  entityType: string;
  entityId: string;
  details?: string | null;
}): Promise<void> {
  await ensureDb();
  if (isPostgresEnabled()) {
    await getPgPool().query(
      `INSERT INTO audit_logs (actor, action, entity_type, entity_id, details) VALUES ($1,$2,$3,$4,$5)`,
      [input.actor, input.action, input.entityType, input.entityId, input.details || null]
    );
    return;
  }
  const db = await getSqliteDb();
  db.prepare(
    `INSERT INTO audit_logs (actor, action, entity_type, entity_id, details) VALUES (?,?,?,?,?)`
  ).run(input.actor, input.action, input.entityType, input.entityId, input.details || null);
}

export async function getAdminOverview() {
  await ensureDb();
  if (isPostgresEnabled()) {
    const pool = getPgPool();
    const [paidStats, pendingCount, volCount, enqCount, galCount, recentDonations, auditLogs] =
      await Promise.all([
        pool.query(
          "SELECT COUNT(*)::int AS count, COALESCE(SUM(amount_paise),0)::bigint AS total_paise FROM donations WHERE status = 'paid'"
        ),
        pool.query("SELECT COUNT(*)::int AS count FROM donations WHERE status IN ('created','pending')"),
        pool.query("SELECT COUNT(*)::int AS count FROM volunteers"),
        pool.query("SELECT COUNT(*)::int AS count FROM enquiries"),
        pool.query("SELECT COUNT(*)::int AS count FROM gallery_items WHERE is_published = TRUE"),
        pool.query("SELECT * FROM donations ORDER BY created_at DESC LIMIT 8"),
        pool.query("SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT 20"),
      ]);
    return {
      successfulDonationsCount: Number(paidStats.rows[0].count),
      totalSuccessfulPaise: Number(paidStats.rows[0].total_paise),
      pendingDonationsCount: Number(pendingCount.rows[0].count),
      volunteerApplicationsCount: Number(volCount.rows[0].count),
      enquiriesCount: Number(enqCount.rows[0].count),
      publishedGalleryCount: Number(galCount.rows[0].count),
      recentDonations: recentDonations.rows.map(mapDonationRow),
      auditLogs: auditLogs.rows.map(mapAuditRow),
    };
  }

  const db = await getSqliteDb();
  const paidStats = db
    .prepare("SELECT COUNT(*) AS count, COALESCE(SUM(amount_paise),0) AS total_paise FROM donations WHERE status = 'paid'")
    .get()!;
  const pendingCount = db
    .prepare("SELECT COUNT(*) AS count FROM donations WHERE status IN ('created','pending')")
    .get()!;
  const volCount = db.prepare("SELECT COUNT(*) AS count FROM volunteers").get()!;
  const enqCount = db.prepare("SELECT COUNT(*) AS count FROM enquiries").get()!;
  const galCount = db.prepare("SELECT COUNT(*) AS count FROM gallery_items WHERE is_published = 1").get()!;
  const recentDonations = db.prepare("SELECT * FROM donations ORDER BY created_at DESC LIMIT 8").all();
  const auditLogs = db.prepare("SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT 20").all();

  return {
    successfulDonationsCount: Number(paidStats.count),
    totalSuccessfulPaise: Number(paidStats.total_paise),
    pendingDonationsCount: Number(pendingCount.count),
    volunteerApplicationsCount: Number(volCount.count),
    enquiriesCount: Number(enqCount.count),
    publishedGalleryCount: Number(galCount.count),
    recentDonations: recentDonations.map(mapDonationRow),
    auditLogs: auditLogs.map(mapAuditRow),
  };
}
