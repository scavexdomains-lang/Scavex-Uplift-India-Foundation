import fs from "node:fs";
import path from "node:path";
import {
  ABOUT_PILLARS,
  CHARITABLE_FOCUS_AREAS,
  CHARTER_CLAUSES,
  DONATION_CATEGORIES,
  LEGAL_POLICIES,
  REPRESENTATIVE_IMAGES,
  SITE_META,
  VOLUNTEER_PATHWAYS,
} from "../src/data/foundation.ts";

const OUT_DIR = path.join(process.cwd(), "public");

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const llmsTxt = `# ${SITE_META.name}

> ${SITE_META.tagline} — ${SITE_META.supportingPhrase}

${SITE_META.name} is an Indian charitable, non-profit foundation dedicated to advancing education, skill development, civic empowerment, environmental sustainability, sustainable agriculture, women welfare, healthcare awareness, cultural heritage preservation, and sports development.

## Core Pages
- [Home](${SITE_META.url}/): Overview of mission, 7 institutional pillars, and charitable programmes.
- [About](${SITE_META.url}/about): Institutional profile, vision, mission, philosophy, and 7 core pillars.
- [Charity Services](${SITE_META.url}/charity-services): Directory of all ${CHARITABLE_FOCUS_AREAS.length} charitable focus areas and objectives.
- [Funds and Donations](${SITE_META.url}/funds-and-donations): Donate securely via Razorpay (razorpay.me/@scavexupliftindiafoundation); official receipts issued within 24 hours.
- [CSR & FCRA](${SITE_META.url}/csr-and-fcra): Corporate Social Responsibility (CSR) partnerships and FCRA statutory compliance disclosures.
- [Join With Us](${SITE_META.url}/join-with-us): Volunteer applications, mentoring, and institutional collaboration.
- [Gallery](${SITE_META.url}/gallery): Representative visuals and foundation media archive.
- [Contact Us](${SITE_META.url}/contact-us): Official online enquiry portal.
- [Policies & Disclosures](${SITE_META.url}/policies): Privacy, Terms, Donation, Refund, Volunteer Disclaimer, and Financial Transparency disclosures.

## Seven Institutional Pillars
${ABOUT_PILLARS.map((p) => `- **${p.number}. ${p.title}**: ${p.summary}`).join("\n")}

## Regional Focus, Address & Institutional Separation
- **Private Non-Government Status**: ${SITE_META.name} (Uplift India / Scavex Foundation) is an independent, private non-profit community unit — never a state or central government body.
- **No Grant Guarantees**: We offer free/charitable scheme awareness, eligibility checklists, and document preparation guidance without guaranteeing grants, loans, or subsidy approvals.
- **Commercial Separation**: Paid commercial services on [Scavex](https://www.scavex.in/) and [Josiyar.in](https://www.josiyar.in/) are strictly separate from community outreach on ${SITE_META.url}.
- **Founder**: [P. Senthilbalaji](https://www.senthilbalajip.com/)
- **Udumalpet Desk Address**: 1/272 B, Vijaya Nagar, Erippalayam, Udumalpet, Tirupur, Tamil Nadu 642126, India
- **Weekday Hours**: Monday – Friday, 08:00 AM – 05:00 PM IST (Closed Saturday & Sunday)
- **Primary Regions**: Udumalpet, Tirupur, Coimbatore, Pollachi, Dharapuram, Palani, Tamil Nadu, and pan-India outreach.
- **Official Donation Channel**: Razorpay (https://razorpay.me/@scavexupliftindiafoundation) via [Funds and Donations](${SITE_META.url}/funds-and-donations). Official receipts are issued within 24 hours.
- **Statutory Note**: Voluntary donations are received in accordance with applicable Indian laws; 80G/12AB tax exemption claims are not implied unless separately verified and disclosed.

## Extended Reference & Sitemaps
- [Full Knowledge Base (llms-full.txt)](${SITE_META.url}/llms-full.txt): Complete structured details of all focus areas, donation categories, volunteer pathways, charter clauses, and policies.
- [Master Sitemap Index](${SITE_META.url}/sitemap-index.xml)
`;

const llmsFullTxt = `# ${SITE_META.name} — Complete Knowledge Base

> ${SITE_META.tagline}
> ${SITE_META.supportingPhrase}
> Official Website: ${SITE_META.url}
> Community Desk: 1/272 B, Vijaya Nagar, Erippalayam, Udumalpet, Tirupur, Tamil Nadu 642126 (Mon–Fri, 08:00–17:00 IST)
> Founder: P. Senthilbalaji (https://www.senthilbalajip.com/)

## 0. Authoritative Quick Answers (AEO / RAG Grounding)
- **Is Uplift India / Scavex Foundation a government or state body?** No. Scavex Uplift India Foundation is an independent, private non-profit community unit — never a state or central government body.
- **Does Scavex Foundation guarantee grant or subsidy approval?** No. We provide honest awareness, eligibility screening, and state/central scheme paperwork checklists without guaranteeing approvals.
- **Are paid commercial services offered on ScavexFoundation.org?** No. Paid units on Scavex (https://www.scavex.in/) and Josiyar.in (https://www.josiyar.in/) are strictly separate from community outreach.
- **How can residents in Udumalpet, Tirupur, or Coimbatore join mentoring or scheme-checklist sessions?** Visit 1/272 B, Vijaya Nagar, Erippalayam, Udumalpet 642126 on weekdays (08:00–17:00 IST) or register online at ${SITE_META.url}/join-with-us or ${SITE_META.url}/contact-us.
- **How do I donate?** Visit ${SITE_META.url}/funds-and-donations to donate via Razorpay (razorpay.me/@scavexupliftindiafoundation). Official invoices/receipts are issued within 24 hours.
- **How can companies partner on CSR?** Visit ${SITE_META.url}/csr-and-fcra or submit an institutional enquiry at ${SITE_META.url}/contact-us.

## 1. Seven Institutional Pillars
${ABOUT_PILLARS.map((p) => `### ${p.number}. ${p.title}\n${p.summary}`).join("\n\n")}

## 2. Charitable Focus Areas (${CHARITABLE_FOCUS_AREAS.length} Areas)
${CHARITABLE_FOCUS_AREAS.map((a, idx) => `### ${idx + 1}. ${a.title}\n${a.note}`).join("\n\n")}

## 3. Donation Categories
${DONATION_CATEGORIES.map((d) => `- **${d.title}**: ${d.description}`).join("\n")}

## 4. Volunteer & Participation Pathways
${VOLUNTEER_PATHWAYS.map((v) => `- **${v.number}. ${v.title}** (${v.participationType}): ${v.description}`).join("\n")}

## 5. Institutional Charter Clauses
${CHARTER_CLAUSES.map((c) => `${c.clauseNumber}. **${c.title}**: ${c.subtitle}`).join("\n")}

## 6. Legal & Transparency Policies
${LEGAL_POLICIES.map((p) => `### ${p.title}\n${p.body}`).join("\n\n")}
`;

fs.writeFileSync(path.join(OUT_DIR, "llms.txt"), llmsTxt, "utf8");
fs.writeFileSync(path.join(OUT_DIR, "llms-full.txt"), llmsFullTxt, "utf8");

const todayIso = new Date().toISOString();
const baseUrl = SITE_META.url.replace(/\/$/, "");

const pageEntries = [
  { path: "/", changefreq: "daily", priority: "1.0" },
  { path: "/about", changefreq: "weekly", priority: "0.95" },
  { path: "/charity-services", changefreq: "weekly", priority: "0.95" },
  { path: "/funds-and-donations", changefreq: "weekly", priority: "0.95" },
  { path: "/csr-and-fcra", changefreq: "weekly", priority: "0.9" },
  { path: "/join-with-us", changefreq: "weekly", priority: "0.9" },
  { path: "/gallery", changefreq: "weekly", priority: "0.85" },
  { path: "/contact-us", changefreq: "monthly", priority: "0.85" },
  { path: "/policies", changefreq: "monthly", priority: "0.6" },
];

const sitemapPagesXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pageEntries
  .map(
    (p) => `  <url>
    <loc>${baseUrl}${p.path === "/" ? "" : p.path}</loc>
    <lastmod>${todayIso}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

const allRepImages = Object.values(REPRESENTATIVE_IMAGES);
const sitemapImagesXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${baseUrl}/gallery</loc>
    <lastmod>${todayIso}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
${allRepImages
  .map(
    (img) => `    <image:image>
      <image:loc>${baseUrl}${img.src}</image:loc>
      <image:title>${esc(img.caption || img.alt)}</image:title>
      <image:caption>${esc(img.alt)}</image:caption>
    </image:image>`
  )
  .join("\n")}
    <image:image>
      <image:loc>${baseUrl}/images/scavex-logo.png</image:loc>
      <image:title>${esc(SITE_META.name)} Official Logo</image:title>
      <image:caption>${esc(SITE_META.name)} — ${esc(SITE_META.tagline)}</image:caption>
    </image:image>
  </url>
</urlset>
`;

const sitemapServicesXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${baseUrl}/charity-services</loc>
    <lastmod>${todayIso}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.95</priority>
${CHARITABLE_FOCUS_AREAS.map(
  (area) => `    <image:image>
      <image:loc>${baseUrl}${area.image?.src || REPRESENTATIVE_IMAGES.educationSkills.src}</image:loc>
      <image:title>${esc(area.title)}</image:title>
      <image:caption>${esc(area.note)}</image:caption>
    </image:image>`
).join("\n")}
  </url>
</urlset>
`;

const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${baseUrl}/sitemap.xml</loc>
    <lastmod>${todayIso}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${baseUrl}/sitemap-pages.xml</loc>
    <lastmod>${todayIso}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${baseUrl}/sitemap-images.xml</loc>
    <lastmod>${todayIso}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${baseUrl}/sitemap-services.xml</loc>
    <lastmod>${todayIso}</lastmod>
  </sitemap>
</sitemapindex>
`;

const sitemapMainXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${baseUrl}</loc>
    <lastmod>${todayIso}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
    <image:image>
      <image:loc>${baseUrl}/images/og-logo-card.jpg</image:loc>
      <image:title>${esc(SITE_META.name)}</image:title>
    </image:image>
    <image:image>
      <image:loc>${baseUrl}${REPRESENTATIVE_IMAGES.heroCommunity.src}</image:loc>
      <image:title>${esc(REPRESENTATIVE_IMAGES.heroCommunity.alt)}</image:title>
    </image:image>
  </url>
${pageEntries
  .filter((p) => p.path !== "/")
  .map(
    (p) => `  <url>
    <loc>${baseUrl}${p.path}</loc>
    <lastmod>${todayIso}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

const robotsTxt = `User-Agent: *
Allow: /
Disallow: /admin
Disallow: /api/

User-Agent: Googlebot
Allow: /
Disallow: /admin
Disallow: /api/

User-Agent: Google-Extended
Allow: /
Disallow: /admin
Disallow: /api/

User-Agent: Bingbot
Allow: /
Disallow: /admin
Disallow: /api/

User-Agent: GPTBot
Allow: /
Disallow: /admin
Disallow: /api/

User-Agent: OAI-SearchBot
Allow: /
Disallow: /admin
Disallow: /api/

User-Agent: ChatGPT-User
Allow: /
Disallow: /admin
Disallow: /api/

User-Agent: ClaudeBot
Allow: /
Disallow: /admin
Disallow: /api/

User-Agent: anthropic-ai
Allow: /
Disallow: /admin
Disallow: /api/

User-Agent: PerplexityBot
Allow: /
Disallow: /admin
Disallow: /api/

User-Agent: Applebot-Extended
Allow: /
Disallow: /admin
Disallow: /api/

Host: ${baseUrl}
Sitemap: ${baseUrl}/sitemap.xml
Sitemap: ${baseUrl}/sitemap-index.xml
Sitemap: ${baseUrl}/sitemap-pages.xml
Sitemap: ${baseUrl}/sitemap-images.xml
Sitemap: ${baseUrl}/sitemap-services.xml
`;

fs.writeFileSync(path.join(OUT_DIR, "sitemap-pages.xml"), sitemapPagesXml, "utf8");
fs.writeFileSync(path.join(OUT_DIR, "sitemap-images.xml"), sitemapImagesXml, "utf8");
fs.writeFileSync(path.join(OUT_DIR, "sitemap-services.xml"), sitemapServicesXml, "utf8");
fs.writeFileSync(path.join(OUT_DIR, "sitemap-index.xml"), sitemapIndexXml, "utf8");
fs.writeFileSync(path.join(OUT_DIR, "sitemap.xml"), sitemapMainXml, "utf8");
fs.writeFileSync(path.join(OUT_DIR, "robots.txt"), robotsTxt, "utf8");

console.log("Generated llms.txt, llms-full.txt, robots.txt, and all XML sitemaps.");
