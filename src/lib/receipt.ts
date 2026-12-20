import fs from "node:fs";
import path from "node:path";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { DonationRecord } from "./db";
import { SITE_META } from "@/data/foundation";

// Palette colors normalized to 0..1 RGB
const FOREST_GREEN = rgb(18 / 255, 60 / 255, 50 / 255); // #123C32
const EMERALD_GREEN = rgb(8 / 255, 125 / 255, 88 / 255); // #087D58
const GOLD = rgb(198 / 255, 160 / 255, 82 / 255); // #C6A052
const CHAMPAGNE = rgb(233 / 255, 216 / 255, 174 / 255); // #E9D8AE
const CHARCOAL = rgb(37 / 255, 43 / 255, 41 / 255); // #252B29
const MUTED = rgb(95 / 255, 108 / 255, 103 / 255);
const WARM_IVORY = rgb(248 / 255, 247 / 255, 242 / 255); // #F8F7F2
const LIGHT_SAGE = rgb(234 / 255, 240 / 255, 233 / 255); // #EAF0E9
const WHITE = rgb(1, 1, 1);

function formatINR(paise: number): string {
  const rupees = paise / 100;
  return `INR ${rupees.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function formatDateIST(isoDate: string): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      dateStyle: "long",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    }).format(new Date(isoDate));
  } catch {
    return isoDate;
  }
}

function wrapLines(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const w of words) {
    if ((current + " " + w).trim().length > maxChars) {
      if (current) lines.push(current);
      current = w;
    } else {
      current = current ? `${current} ${w}` : w;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Generates an official institutional Donation Receipt PDF (NOT a GST tax invoice)
 * strictly for verified paid donations.
 */
export async function generateDonationReceiptPdf(donation: DonationRecord): Promise<Uint8Array> {
  if (donation.status !== "paid" || !donation.receiptNumber) {
    throw new Error("Donation receipt can only be generated for verified paid transactions.");
  }

  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(`Donation Receipt ${donation.receiptNumber} - ${SITE_META.name}`);
  pdfDoc.setAuthor(SITE_META.name);
  pdfDoc.setSubject("Official Charitable Donation Receipt");

  const page = pdfDoc.addPage([595.28, 841.89]); // A4
  const { width, height } = page.getSize();

  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontSerif = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);

  // Outer institutional border frame
  page.drawRectangle({
    x: 24,
    y: 24,
    width: width - 48,
    height: height - 48,
    borderColor: GOLD,
    borderWidth: 1.2,
    color: WHITE,
  });

  // Top Header Banner (Deep Forest Green)
  const headerH = 128;
  page.drawRectangle({
    x: 24,
    y: height - 24 - headerH,
    width: width - 48,
    height: headerH,
    color: FOREST_GREEN,
  });

  // Gold accent bar below header
  page.drawRectangle({
    x: 24,
    y: height - 24 - headerH - 4,
    width: width - 48,
    height: 4,
    color: GOLD,
  });

  // Embed official Scavex logo PNG on a clean white card in the PDF header
  let logoDrawn = false;
  try {
    const logoPath = path.join(process.cwd(), "public", "images", "scavex-logo.png");
    if (fs.existsSync(logoPath)) {
      const logoBytes = fs.readFileSync(logoPath);
      const logoImg = await pdfDoc.embedPng(logoBytes);
      const scaled = logoImg.scaleToFit(126, 38);
      page.drawRectangle({
        x: 42,
        y: height - 108,
        width: scaled.width + 18,
        height: 48,
        color: WHITE,
        borderColor: GOLD,
        borderWidth: 1,
      });
      page.drawImage(logoImg, {
        x: 51,
        y: height - 108 + (48 - scaled.height) / 2,
        width: scaled.width,
        height: scaled.height,
      });
      logoDrawn = true;
    }
  } catch {
    logoDrawn = false;
  }

  const textStartX = logoDrawn ? 204 : 48;

  // Organisation Name & Tagline
  page.drawText("SCAVEX UPLIFT INDIA FOUNDATION", {
    x: textStartX,
    y: height - 66,
    size: logoDrawn ? 15 : 16.5,
    font: fontBold,
    color: WHITE,
  });
  page.drawText("Education, Empowerment, Sustainability & Social Development", {
    x: textStartX,
    y: height - 84,
    size: 8.5,
    font: fontRegular,
    color: CHAMPAGNE,
  });

  const verifiedMetaParts: string[] = [];
  if (SITE_META.verifiedEmail) verifiedMetaParts.push(`Email: ${SITE_META.verifiedEmail}`);
  if (SITE_META.verifiedPhone) verifiedMetaParts.push(`Tel: ${SITE_META.verifiedPhone}`);
  if (SITE_META.verifiedAddress) verifiedMetaParts.push(SITE_META.verifiedAddress);
  const contactLine =
    verifiedMetaParts.length > 0
      ? verifiedMetaParts.join("  |  ")
      : `Official Portal: ${SITE_META.url}`;

  page.drawText(contactLine, {
    x: textStartX,
    y: height - 102,
    size: 8,
    font: fontRegular,
    color: WHITE,
  });

  // Document Title Strip
  let cursorY = height - 188;
  page.drawText("OFFICIAL DONATION RECEIPT", {
    x: 48,
    y: cursorY,
    size: 18,
    font: fontSerif,
    color: FOREST_GREEN,
  });

  page.drawText("VERIFIED VOLUNTARY CONTRIBUTION", {
    x: width - 220,
    y: cursorY + 3,
    size: 8.5,
    font: fontBold,
    color: EMERALD_GREEN,
  });

  cursorY -= 12;
  page.drawLine({
    start: { x: 48, y: cursorY },
    end: { x: width - 48, y: cursorY },
    thickness: 0.8,
    color: GOLD,
  });

  // Key Metadata Grid Box (Warm Ivory)
  cursorY -= 72;
  page.drawRectangle({
    x: 48,
    y: cursorY,
    width: width - 96,
    height: 58,
    color: WARM_IVORY,
    borderColor: CHAMPAGNE,
    borderWidth: 0.8,
  });

  const col1X = 62;
  const col2X = 235;
  const col3X = 408;

  page.drawText("RECEIPT NUMBER", { x: col1X, y: cursorY + 39, size: 7.5, font: fontBold, color: MUTED });
  page.drawText(donation.receiptNumber, { x: col1X, y: cursorY + 21, size: 10.5, font: fontBold, color: FOREST_GREEN });

  page.drawText("DONATION REFERENCE", { x: col2X, y: cursorY + 39, size: 7.5, font: fontBold, color: MUTED });
  page.drawText(donation.donationRef, { x: col2X, y: cursorY + 21, size: 10, font: fontBold, color: CHARCOAL });

  page.drawText("PAYMENT DATE (IST)", { x: col3X, y: cursorY + 39, size: 7.5, font: fontBold, color: MUTED });
  page.drawText(formatDateIST(donation.paidAt || donation.createdAt), {
    x: col3X,
    y: cursorY + 21,
    size: 8.8,
    font: fontBold,
    color: CHARCOAL,
  });

  // Highlighted Contribution Box (Light Sage)
  cursorY -= 76;
  page.drawRectangle({
    x: 48,
    y: cursorY,
    width: width - 96,
    height: 62,
    color: LIGHT_SAGE,
    borderColor: EMERALD_GREEN,
    borderWidth: 0.8,
  });

  page.drawText("CONTRIBUTION RECEIVED", {
    x: 62,
    y: cursorY + 42,
    size: 8,
    font: fontBold,
    color: EMERALD_GREEN,
  });
  page.drawText(formatINR(donation.amountPaise), {
    x: 62,
    y: cursorY + 17,
    size: 20,
    font: fontBold,
    color: FOREST_GREEN,
  });

  page.drawText("DESIGNATED OBJECTIVE / PURPOSE", {
    x: 270,
    y: cursorY + 42,
    size: 8,
    font: fontBold,
    color: MUTED,
  });
  const purposeLines = wrapLines(donation.purpose, 38);
  purposeLines.slice(0, 2).forEach((line, idx) => {
    page.drawText(line, {
      x: 270,
      y: cursorY + 24 - idx * 13,
      size: 10.5,
      font: fontBold,
      color: CHARCOAL,
    });
  });

  // Donor Details Section
  cursorY -= 32;
  page.drawText("DONOR PARTICULARS", {
    x: 48,
    y: cursorY,
    size: 9.5,
    font: fontBold,
    color: FOREST_GREEN,
  });
  cursorY -= 8;
  page.drawLine({
    start: { x: 48, y: cursorY },
    end: { x: width - 48, y: cursorY },
    thickness: 0.5,
    color: CHAMPAGNE,
  });

  const donorRows: Array<[string, string]> = [
    [
      "Donor Name",
      donation.isAnonymous
        ? `${donation.fullName} (Public Display: Anonymous)`
        : donation.fullName,
    ],
    ["Donor Category", donation.donorType],
    ["Email Address", donation.email],
    ["Mobile Number", donation.mobile],
    [
      "Location",
      [donation.city, donation.state, donation.country, donation.postalCode]
        .filter(Boolean)
        .join(", "),
    ],
  ];

  if (donation.address) {
    donorRows.push(["Address", donation.address]);
  }
  if (donation.pan) {
    donorRows.push(["PAN (Supplied by Donor)", donation.pan]);
  }

  for (const [label, value] of donorRows) {
    cursorY -= 20;
    page.drawText(label, { x: 48, y: cursorY, size: 9, font: fontBold, color: MUTED });
    const valLines = wrapLines(value, 56);
    valLines.forEach((line, i) => {
      page.drawText(line, {
        x: 195,
        y: cursorY - i * 12,
        size: 9.5,
        font: fontRegular,
        color: CHARCOAL,
      });
    });
    if (valLines.length > 1) {
      cursorY -= (valLines.length - 1) * 12;
    }
  }

  // Payment Gateway Verification Section
  cursorY -= 30;
  page.drawText("PAYMENT GATEWAY VERIFICATION", {
    x: 48,
    y: cursorY,
    size: 9.5,
    font: fontBold,
    color: FOREST_GREEN,
  });
  cursorY -= 8;
  page.drawLine({
    start: { x: 48, y: cursorY },
    end: { x: width - 48, y: cursorY },
    thickness: 0.5,
    color: CHAMPAGNE,
  });

  const paymentRows: Array<[string, string]> = [
    ["Payment Gateway", "Razorpay (Server-Verified Signature)"],
    ["Razorpay Payment ID", donation.razorpayPaymentId || "Verified"],
    ["Razorpay Order ID", donation.razorpayOrderId],
    ["Payment Status", "PAID & VERIFIED"],
    ["Receipt Generated On", formatDateIST(new Date().toISOString())],
  ];

  for (const [label, value] of paymentRows) {
    cursorY -= 20;
    page.drawText(label, { x: 48, y: cursorY, size: 9, font: fontBold, color: MUTED });
    page.drawText(value, {
      x: 195,
      y: cursorY,
      size: 9.5,
      font: label === "Payment Status" ? fontBold : fontRegular,
      color: label === "Payment Status" ? EMERALD_GREEN : CHARCOAL,
    });
  }

  // Authorised Declaration Footer Box
  const declY = 82;
  page.drawRectangle({
    x: 48,
    y: declY,
    width: width - 96,
    height: 92,
    color: WARM_IVORY,
    borderColor: GOLD,
    borderWidth: 0.7,
  });

  page.drawText("AUTHORISED RECEIPT DECLARATION", {
    x: 62,
    y: declY + 72,
    size: 8,
    font: fontBold,
    color: FOREST_GREEN,
  });

  const declarationLines = [
    "This is an official electronic Donation Receipt acknowledging a voluntary charitable contribution to Scavex Uplift",
    "India Foundation. This document is NOT a GST tax invoice or commercial sales invoice. Contributions are applied",
    "towards the foundation's stated charitable and non-profit objectives in accordance with applicable laws.",
    "Tax exemption status (such as Section 80G) is not implied by this receipt unless separately notified with verified",
    "statutory approval details. Electronically generated and cryptographically verified; no physical signature required.",
  ];
  declarationLines.forEach((line, idx) => {
    page.drawText(line, {
      x: 62,
      y: declY + 56 - idx * 11,
      size: 7.7,
      font: fontRegular,
      color: CHARCOAL,
    });
  });

  // Bottom bar
  page.drawText(`${SITE_META.name}  |  ${SITE_META.tagline}`, {
    x: 48,
    y: 44,
    size: 7.8,
    font: fontRegular,
    color: MUTED,
  });

  return pdfDoc.save();
}
