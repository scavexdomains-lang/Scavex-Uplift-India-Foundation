# Scavex Uplift India Foundation — Institutional Web Platform

Official web platform for **Scavex Uplift India Foundation**, built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Razorpay Payment Gateway, PDF Donation Receipt generation (`pdf-lib`), and PostgreSQL / SQLite persistence.

## Public Pages (Strictly 7 Main Navigation Routes)

1. `/` — **Home**
2. `/about` — **About**
3. `/charity-services` — **Charity Services**
4. `/funds-and-donations` — **Funds and Donations**
5. `/join-with-us` — **Join With Us**
6. `/gallery` — **Gallery**
7. `/contact-us` — **Contact Us**

Supporting internal & compliance routes (outside main navigation):
- `/policies` — Privacy Policy, Terms & Conditions, Donation Policy, Refund & Cancellation Policy, Volunteer Participation Disclaimer, Financial Transparency Statement, Contact Policy
- `/admin` — Authenticated Internal Administrative Portal (Donations, Receipts, Volunteers, Enquiries, Gallery Media, Audit Logs)
- `/sitemap.xml` and `/robots.txt`

## Local Development

1. Copy `.env.example` to `.env.local` and configure credentials:
   ```bash
   cp .env.example .env.local
   ```
2. Install dependencies and start the development server:
   ```bash
   npm install
   npm run dev
   ```
3. Without `DATABASE_URL`, local development automatically initializes a relational SQLite database at `./data/scavex.db` using Node's built-in `node:sqlite`.

## Production & Vercel Deployment

1. Provision a PostgreSQL database (Neon, Supabase, or Vercel Postgres) and set `DATABASE_URL`. Tables (`donations`, `donation_webhook_events`, `volunteers`, `enquiries`, `gallery_items`, `audit_logs`) initialize automatically on first connection.
2. Configure Razorpay environment variables:
   - `RAZORPAY_KEY_ID`
   - `RAZORPAY_KEY_SECRET`
   - `RAZORPAY_WEBHOOK_SECRET`
   - `NEXT_PUBLIC_RAZORPAY_KEY_ID`
3. Configure strong signing secrets:
   - `ADMIN_SESSION_SECRET`
   - `RECEIPT_TOKEN_SECRET`
   - `ADMIN_EMAIL` and `ADMIN_PASSWORD_HASH` (bcrypt hash)
4. Configure the Razorpay Webhook URL to `https://<your-domain>/api/donations/webhook` subscribed to `payment.captured`, `order.paid`, and `payment.failed`.

## Verification Commands

```bash
npm run typecheck
npm run lint
npm run build
```
