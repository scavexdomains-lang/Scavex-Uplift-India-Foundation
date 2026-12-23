import fs from "node:fs";
import path from "node:path";

// Load data directly by reading foundation.ts? No — let's import or parse cleanly via ts/mjs or inline exact authoritative data from src/data/foundation.ts using Node 24 TypeScript strip-types!
import {
  ABOUT_PILLARS,
  CHARITABLE_FOCUS_AREAS,
  CHARITY_CATEGORIES,
  CHARTER_CLAUSES,
  DONATION_CATEGORIES,
  ENQUIRY_CATEGORIES,
  GALLERY_CATEGORIES,
  LEGAL_POLICIES,
  MAIN_NAV_ITEMS,
  REPRESENTATIVE_GALLERY_ITEMS,
  REPRESENTATIVE_IMAGES,
  SITE_META,
  SUGGESTED_DONATION_AMOUNTS,
  VOLUNTEER_INTEREST_AREAS,
  VOLUNTEER_PARTICIPATION_TYPES,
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

function brandText(text, isHeading = false) {
  return esc(text).replace(
    /Scavex Uplift India Foundation/gi,
    (m) =>
      `<span class="font-brand uppercase ${
        isHeading
          ? "text-[0.76em] tracking-[0.08em] text-[#087D58] inline-block"
          : "text-[0.85em] tracking-[0.08em] text-[#123C32]"
      }">${m}</span>`
  );
}

function headingBox({ eyebrow, title, description = "", align = "left", accent = "emerald", tag = "h2" }) {
  const isCentered = align === "center";
  const bar =
    accent === "gold"
      ? "from-[#C6A052] via-[#E9D8AE] to-[#087D58]"
      : accent === "forest"
        ? "from-[#123C32] via-[#087D58] to-[#C6A052]"
        : "from-[#087D58] via-[#123C32] to-[#C6A052]";
  const badge =
    accent === "gold"
      ? "bg-gradient-to-r from-[#FAF6EC] to-[#F4EAD2] text-[#8B6821] border-[#C6A052]/50"
      : "bg-gradient-to-r from-[#EAF0E9] to-[#DCE8DC] text-[#087D58] border-[#087D58]/30";

  return `
  <div data-reveal class="relative rounded-3xl bg-white border border-[#123C32]/14 shadow-[0_14px_42px_rgba(18,60,50,0.08)] p-6 sm:p-9 overflow-hidden ${
    isCentered ? "text-center mx-auto max-w-4xl" : "w-full"
  }">
    <div aria-hidden="true" class="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${bar}"></div>
    <div aria-hidden="true" class="absolute -right-12 -top-12 w-44 h-44 rounded-full bg-[#EAF0E9]/85 blur-2xl pointer-events-none"></div>
    <div aria-hidden="true" class="absolute -left-10 -bottom-10 w-36 h-36 rounded-full bg-[#FAF6EC]/85 blur-2xl pointer-events-none"></div>
    <div class="relative z-10 space-y-3.5">
      <span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-[11px] font-bold uppercase tracking-[0.2em] shadow-2xs ${badge}">
        <span class="w-2 h-2 rounded-full bg-[#C6A052]" aria-hidden="true"></span>
        <span>${esc(eyebrow)}</span>
      </span>
      <${tag} class="font-display font-bold text-2xl sm:text-4xl lg:text-[42px] text-[#123C32] leading-[1.16] ${isCentered ? "" : "border-l-4 border-[#087D58] pl-4"}">${brandText(title, true)}</${tag}>
      <div class="h-[3px] w-24 bg-gradient-to-r from-[#087D58] via-[#C6A052] to-transparent rounded-full ${isCentered ? "mx-auto" : ""}"></div>
      ${description ? `<p class="text-sm sm:text-base text-[#252B29]/85 leading-relaxed pt-1 ${isCentered ? "max-w-2xl mx-auto" : ""}">${brandText(description, false)}</p>` : ""}
    </div>
  </div>`;
}

function breadcrumbsHtml(items, fallbackHref = "/") {
  const lis = items
    .map((item, idx) => {
      const isLast = idx === items.length - 1;
      return `<li class="inline-flex items-center gap-1.5"><a href="${item.href}" ${
        isLast
          ? 'aria-current="page" class="font-bold text-[#123C32] pointer-events-none"'
          : 'class="text-[#252B29]/75 hover:text-[#087D58] underline underline-offset-2"'
      }>${esc(item.label)}</a></li>`;
    })
    .join("");

  return `
  <div class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#123C32]/10">
    <div class="flex flex-wrap items-center gap-3">
      <button type="button" id="breadcrumb-back-btn" data-fallback="${fallbackHref}" class="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg bg-white border border-[#123C32]/15 text-xs font-semibold text-[#123C32] hover:bg-[#EAF0E9] transition-colors">
        <span aria-hidden="true">&larr;</span>
        <span>Back</span>
      </button>
      <nav aria-label="Breadcrumbs" class="breadcrumb">
        <ol class="flex flex-wrap items-center gap-1.5 text-xs">${lis}</ol>
      </nav>
    </div>
    <button type="button" id="breadcrumb-share-btn" aria-label="Share this page" class="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg bg-white border border-[#123C32]/12 text-xs font-semibold text-[#123C32] hover:bg-[#F8F7F2] transition-colors">
      <span data-share-label>Share</span>
    </button>
  </div>`;
}

function headerHtml(activePath) {
  const desktopLinks = MAIN_NAV_ITEMS.map((item) => {
    const active = item.href === activePath;
    return `<a href="${item.href}" ${active ? 'aria-current="page"' : ""} class="relative px-2.5 2xl:px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap transition-all rounded-lg ${
      active
        ? "text-[#123C32] bg-[#EAF0E9] border border-[#087D58]/20 shadow-2xs"
        : "text-[#252B29]/85 hover:text-[#123C32] hover:bg-[#F8F7F2]"
    }">${esc(item.label)}${
      active
        ? '<span aria-hidden="true" class="absolute bottom-0.5 left-2.5 right-2.5 h-[2px] rounded-full bg-gradient-to-r from-[#087D58] to-[#C6A052]"></span>'
        : ""
    }</a>`;
  }).join("");

  const mobileLinks = MAIN_NAV_ITEMS.map((item, idx) => {
    const active = item.href === activePath;
    return `<li><a href="${item.href}" ${active ? 'aria-current="page"' : ""} class="flex items-center justify-between min-h-[50px] px-4 py-2.5 rounded-xl text-[15.5px] font-semibold transition-colors ${
      active
        ? "bg-white text-[#123C32] border border-[#087D58]/35 shadow-sm"
        : "bg-white/60 text-[#252B29] hover:bg-white hover:text-[#123C32] border border-transparent"
    }"><span class="flex items-center gap-3"><span class="text-[11px] font-mono font-bold text-[#087D58]">0${idx + 1}</span><span>${esc(item.label)}</span></span><span aria-hidden="true" class="text-[#C6A052]">&nearr;</span></a></li>`;
  }).join("");

  return `
  <div id="scroll-progress" aria-hidden="true" style="transform:scaleX(0);transform-origin:0% 50%" class="fixed top-0 left-0 right-0 h-[3px] z-50 bg-gradient-to-r from-[#087D58] via-[#C6A052] to-[#123C32] pointer-events-none"></div>
  <header id="site-header" class="fixed top-0 inset-x-0 z-40 transition-all duration-300 bg-white/80 backdrop-blur-md border-b border-[#123C32]/8">
    <div aria-hidden="true" class="h-[3px] w-full bg-gradient-to-r from-[#123C32] via-[#087D58] to-[#C6A052]"></div>
    <div class="max-w-[1380px] mx-auto px-3.5 sm:px-6 lg:px-8">
      <div class="h-[68px] sm:h-[74px] lg:h-[80px] flex items-center justify-between gap-2 sm:gap-4">
        <a href="/" class="shrink-0 rounded-lg py-1 min-w-0" aria-label="Scavex Uplift India Foundation — Home">
          <span class="inline-flex flex-col items-start">
            <img src="/images/scavex-logo.webp" alt="Scavex Uplift India Foundation Logo" width="1560" height="463" class="h-6 sm:h-8 w-auto object-contain" />
            <span class="font-brand mt-0.5 sm:mt-1 text-[7px] sm:text-[9px] tracking-[0.12em] sm:tracking-[0.18em] uppercase text-[#123C32]">UPLIFT INDIA FOUNDATION</span>
          </span>
        </a>
        <nav aria-label="Primary" class="hidden xl:flex items-center gap-1">${desktopLinks}</nav>
        <div class="flex items-center gap-2 sm:gap-3 shrink-0">
          <a href="/funds-and-donations" class="sm:hidden inline-flex items-center justify-center px-3 py-2 rounded-lg text-[11px] font-bold tracking-[0.06em] uppercase bg-gradient-to-r from-[#123C32] to-[#087D58] text-white shadow-sm border border-[#C6A052]/30">DONATE</a>
          <a href="/funds-and-donations" class="hidden sm:inline-flex items-center gap-2 px-4 lg:px-5 py-2.5 rounded-lg text-xs lg:text-[13px] font-bold tracking-[0.06em] uppercase transition-all whitespace-nowrap bg-gradient-to-r from-[#123C32] to-[#087D58] text-white hover:from-[#087D58] hover:to-[#123C32] shadow-sm border border-[#C6A052]/30">
            <span>SUPPORT OUR MISSION</span><span aria-hidden="true" class="text-[#E9D8AE]">&nearr;</span>
          </a>
          <button type="button" id="drawer-open-btn" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-nav-drawer" class="xl:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-lg border border-[#123C32]/15 bg-[#F8F7F2] text-[#123C32] hover:bg-[#EAF0E9] transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>
        </div>
      </div>
    </div>
  </header>

  <dialog id="mobile-nav-drawer" aria-label="Mobile navigation" class="mobile-drawer">
    <div class="ml-auto h-full w-full max-w-[390px] bg-[#F8F7F2] text-[#123C32] flex flex-col justify-between shadow-2xl border-l border-[#123C32]/10 mobile-drawer-panel">
      <div class="flex items-center justify-between px-5 py-4 bg-white border-b border-[#123C32]/10">
        <a href="/" class="rounded-md">
          <span class="inline-flex flex-col items-start">
            <img src="/images/scavex-logo.webp" alt="Scavex Uplift India Foundation Logo" width="1560" height="463" class="h-7 w-auto object-contain" />
            <span class="font-brand mt-1 text-[8px] tracking-[0.18em] uppercase text-[#123C32]">UPLIFT INDIA FOUNDATION</span>
          </span>
        </a>
        <button type="button" id="drawer-close-btn" autofocus aria-label="Close navigation menu" class="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#123C32]/15 bg-[#F8F7F2] text-[#123C32] hover:bg-[#EAF0E9] transition-colors">&times;</button>
      </div>
      <nav aria-label="Mobile Primary" class="flex-1 overflow-y-auto px-5 py-5">
        <p class="text-[11px] font-bold uppercase tracking-[0.18em] text-[#087D58] mb-3 px-2">Foundation Menu</p>
        <ul class="space-y-2">${mobileLinks}</ul>
        <div class="mt-6 p-4 rounded-xl bg-white border border-[#123C32]/10 space-y-1">
          <p class="font-brand text-[9px] uppercase text-[#123C32]">${esc(SITE_META.name)}</p>
          <p class="font-editorial italic text-sm text-[#087D58] font-semibold leading-relaxed">${esc(SITE_META.tagline)}</p>
        </div>
      </nav>
      <div class="p-5 bg-white border-t border-[#123C32]/10 space-y-3">
        <a href="/funds-and-donations" class="flex items-center justify-center gap-2.5 w-full min-h-[52px] px-5 py-3 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-sm tracking-[0.06em] uppercase shadow-md">SUPPORT OUR MISSION</a>
        <a href="/policies" class="block text-center text-xs font-medium text-[#252B29]/70 hover:text-[#123C32] py-1">Policies, Governance &amp; Disclosures</a>
      </div>
    </div>
  </dialog>`;
}

function footerHtml() {
  const year = new Date().getFullYear();
  const navLinks = MAIN_NAV_ITEMS.map(
    (item) =>
      `<li><a href="${item.href}" class="text-[#252B29]/85 hover:text-[#087D58] font-medium transition-colors inline-flex items-center gap-1.5 py-0.5">${esc(item.label)}</a></li>`
  ).join("");

  return `
  <button type="button" id="back-to-top" aria-label="Back to top" aria-hidden="true" tabindex="-1" class="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 min-h-[46px] px-4 py-2.5 rounded-full bg-white/95 backdrop-blur-md border border-[#C6A052]/60 text-[#123C32] text-xs font-bold uppercase tracking-wider shadow-[0_10px_30px_rgba(18,60,50,0.16)] hover:bg-[#123C32] hover:text-white transition-all duration-200 opacity-0 translate-y-4 pointer-events-none">
    <span aria-hidden="true">&uarr;</span><span class="hidden sm:inline">Top</span>
  </button>
  <footer class="bg-[#F8F7F2] text-[#252B29] border-t border-[#123C32]/12">
    <div aria-hidden="true" class="h-[3px] w-full bg-gradient-to-r from-[#087D58] via-[#C6A052] to-[#123C32]"></div>
    <div class="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
        <div class="lg:col-span-4 space-y-4">
          <a href="/" class="inline-block rounded-lg">
            <span class="inline-flex flex-col items-start px-3 py-1.5 rounded-xl bg-white/95 shadow-sm border border-[#C6A052]/40">
              <img src="/images/scavex-logo.webp" alt="Scavex Uplift India Foundation Official Logo" width="1560" height="463" class="h-8 sm:h-10 w-auto object-contain" />
              <span class="font-brand mt-1 text-[8px] sm:text-[9px] tracking-[0.18em] uppercase text-[#123C32]">UPLIFT INDIA FOUNDATION</span>
            </span>
          </a>
          <p class="font-brand text-[10px] tracking-[0.14em] uppercase text-[#123C32]">${esc(SITE_META.name)}</p>
          <p class="font-editorial italic text-lg text-[#087D58] font-semibold leading-snug">${esc(SITE_META.tagline)}</p>
          <p class="text-sm text-[#252B29]/80 leading-relaxed">${brandText("Scavex Uplift India Foundation")} (Uplift India / Scavex Foundation) is an independent, private non-profit community unit — never a state or government body — supporting local enterprise mentoring, welfare outreach, and state/central scheme paperwork checklists across Udumalpet (642126), Tirupur, Coimbatore, Pollachi, and Tamil Nadu.</p>
          <div class="text-xs text-[#252B29]/80 space-y-1 bg-white/80 rounded-xl p-3 border border-[#123C32]/10">
            <p><strong class="text-[#123C32]">Community Desk:</strong> 1/272 B, Vijaya Nagar, Erippalayam, Udumalpet, Tirupur, Tamil Nadu 642126</p>
            <p><strong class="text-[#123C32]">Hours:</strong> Monday – Friday, 08:00 AM – 05:00 PM IST (Closed Weekends)</p>
          </div>
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF0E9] border border-[#087D58]/20 text-xs font-semibold text-[#123C32]">Private Community Unit &bull; Non-Government</div>
        </div>
        <div class="lg:col-span-3">
          <h2 class="text-xs font-bold uppercase tracking-[0.18em] text-[#087D58] mb-4">Foundation Pages</h2>
          <ul class="space-y-2.5 text-sm">${navLinks}</ul>
        </div>
        <div class="lg:col-span-3">
          <h2 class="text-xs font-bold uppercase tracking-[0.18em] text-[#087D58] mb-4">Governance &amp; Ecosystem</h2>
          <ul class="space-y-2.5 text-sm">
            <li><a href="/policies#privacy-policy" class="text-[#252B29]/85 hover:text-[#087D58]">Privacy Policy</a></li>
            <li><a href="/policies#terms-and-conditions" class="text-[#252B29]/85 hover:text-[#087D58]">Terms and Conditions</a></li>
            <li><a href="/policies#donation-policy" class="text-[#252B29]/85 hover:text-[#087D58]">Donation Policy</a></li>
            <li><a href="/policies#refund-and-cancellation" class="text-[#252B29]/85 hover:text-[#087D58]">Refund &amp; Cancellation Policy</a></li>
            <li><a href="/policies#volunteer-disclaimer" class="text-[#252B29]/85 hover:text-[#087D58]">Volunteer Participation Disclaimer</a></li>
            <li><a href="/policies#financial-transparency" class="text-[#252B29]/85 hover:text-[#087D58]">Financial Transparency Statement</a></li>
            <li class="pt-2 border-t border-[#123C32]/10"><span class="block text-[11px] font-bold uppercase tracking-wider text-[#087D58] mb-1">Separate Ecosystem Links</span></li>
            <li><a href="https://www.scavex.in/" target="_blank" rel="noopener noreferrer" class="text-[#252B29]/85 hover:text-[#087D58]">Scavex (Paid Commercial Units) &nearr;</a></li>
            <li><a href="https://www.josiyar.in/" target="_blank" rel="noopener noreferrer" class="text-[#252B29]/85 hover:text-[#087D58]">Josiyar.in (Separate Commercial Portal) &nearr;</a></li>
            <li><a href="https://www.senthilbalajip.com/" target="_blank" rel="noopener noreferrer" class="text-[#252B29]/85 hover:text-[#087D58]">P. Senthilbalaji (Founder Profile) &nearr;</a></li>
          </ul>
        </div>
        <div class="lg:col-span-2 space-y-4">
          <h2 class="text-xs font-bold uppercase tracking-[0.18em] text-[#087D58] mb-4">Connect &amp; Support</h2>
          <p class="text-xs text-[#252B29]/75 leading-relaxed">For official community desk visits, enterprise mentoring, scheme checklists, donations, and volunteering, use our verified portal.</p>
          <a href="/funds-and-donations" class="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-[#123C32] text-white font-bold text-xs tracking-wider uppercase hover:bg-[#087D58] transition-colors shadow-sm">Donate Now &rarr;</a>
          <a href="/sitemap-index.xml" class="inline-block text-[11px] font-semibold text-[#087D58] hover:underline">XML Sitemap Index</a>
        </div>
      </div>
      <div class="mt-12 pt-8 border-t border-[#123C32]/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-xs text-[#252B29]/75">
        <p>&copy; ${year} ${esc(SITE_META.name)}. Private non-profit community unit — not a government agency.</p>
        <p class="max-w-3xl leading-relaxed"><strong>Three-Tier Separation Disclosure:</strong> Uplift India community outreach on ScavexFoundation.org operates strictly separate from commercial divisions on <a href="https://www.scavex.in/" target="_blank" rel="noopener noreferrer" class="underline text-[#087D58]">Scavex</a> and <a href="https://www.josiyar.in/" target="_blank" rel="noopener noreferrer" class="underline text-[#087D58]">Josiyar.in</a>. We do not guarantee grant or subsidy approval. Voluntary donations follow applicable Indian laws; 80G/12AB exemptions are not implied unless separately verified.</p>
      </div>
    </div>
  </footer>`;
}

function writePageFiles(slug, html) {
  fs.writeFileSync(path.join(OUT_DIR, `${slug}.html`), html, "utf8");
  if (slug !== "index") {
    const dir = path.join(OUT_DIR, slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), html, "utf8");
  }
}

function wrapPage({
  title,
  description,
  pathUrl,
  activeNav,
  bodyHtml,
  scripts = [],
  noIndex = false,
  includeChrome = true,
  ogImage = REPRESENTATIVE_IMAGES.heroCommunity,
  keywords = [],
  pageType = "WebPage",
  faqs = [],
  includeFocusList = false,
}) {
  const fullTitle =
    pathUrl === "/"
      ? "Scavex Foundation | Uplift India Udumalpet Unit"
      : `${title} | Scavex Foundation Uplift India`;
  const canonical = `${SITE_META.url}${pathUrl === "/" ? "" : pathUrl}`;
  const ogImgUrl = `${SITE_META.url}/images/og-logo-card.jpg`;
  const ogImgW = 1200;
  const ogImgH = 630;
  const ogImgAlt = `${SITE_META.name} — ${SITE_META.tagline}`;
  const allKeywords = [
    "Scavex Foundation",
    "Uplift India",
    "Scavex Uplift Foundation",
    "Scavex Uplift India Foundation",
    "Scavex Foundation India",
    "ScavexFoundation.org",
    "Scavex Foundation Udumalpet",
    "Scavex Foundation Erippalayam",
    "Scavex Foundation 642126",
    "Scavex Foundation Tirupur",
    "Scavex Foundation Coimbatore",
    "Scavex Foundation Pollachi",
    "Scavex Foundation Dharapuram",
    "Scavex Foundation Palani",
    "private community unit Tamil Nadu",
    "local enterprise mentoring Udumalpet",
    "welfare outreach Tamil Nadu",
    "state and central scheme paperwork help",
    "Igniting India Infinitely",
    ...keywords,
  ];

  const orgNode = {
    "@type": "NGO",
    "@id": `${SITE_META.url}/#organization`,
    name: SITE_META.name,
    alternateName: [
      "Scavex Foundation",
      "Uplift India",
      "Scavex Uplift Foundation",
      "Scavex Foundation India",
      "Scavex Uplift",
      "Scavex",
    ],
    url: SITE_META.url,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_META.url}/images/scavex-logo.png`,
      width: 1560,
      height: 463,
    },
    image: `${SITE_META.url}/images/og-logo-card.jpg`,
    slogan: SITE_META.tagline,
    description:
      "Scavex Uplift India Foundation (Uplift India / Scavex Foundation) is an independent, private non-profit community unit — never a state or government body — based in Erippalayam, Udumalpet (642126), serving Tirupur and Coimbatore with local enterprise mentoring, welfare outreach, and state/central scheme paperwork guidance.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "1/272 B, Vijaya Nagar, Erippalayam",
      addressLocality: "Udumalpet",
      addressRegion: "Tamil Nadu",
      postalCode: "642126",
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:00",
      },
    ],
    founder: {
      "@type": "Person",
      name: "P. Senthilbalaji",
      url: "https://www.senthilbalajip.com/",
      sameAs: ["https://www.senthilbalajip.com/"],
    },
    areaServed: [
      { "@type": "City", name: "Udumalpet" },
      { "@type": "City", name: "Tirupur" },
      { "@type": "City", name: "Coimbatore" },
      { "@type": "City", name: "Pollachi" },
      { "@type": "City", name: "Dharapuram" },
      { "@type": "City", name: "Palani" },
      { "@type": "State", name: "Tamil Nadu" },
      { "@type": "Country", name: "India" },
    ],
    sameAs: [
      "https://www.scavex.in/",
      "https://www.josiyar.in/",
      "https://www.senthilbalajip.com/",
      "https://razorpay.me/@scavexupliftindiafoundation",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      url: `${SITE_META.url}/contact-us`,
      availableLanguage: ["English", "Tamil"],
      areaServed: "IN",
    },
    potentialAction: [
      {
        "@type": "DonateAction",
        name: "Donate to Scavex Uplift India Foundation",
        target: `${SITE_META.url}/funds-and-donations`,
      },
      {
        "@type": "JoinAction",
        name: "Volunteer or Partner with Scavex Uplift India Foundation",
        target: `${SITE_META.url}/join-with-us`,
      },
    ],
    knowsAbout: [
      ...CHARITABLE_FOCUS_AREAS.map((f) => f.title),
      "Corporate Social Responsibility (CSR) Partnerships",
      "Skill Development and Employability",
      "Civic Responsibility and Youth Leadership",
      "Science, Innovation, and Space Research Awareness",
      "Youth Cricket Development",
    ],
  };

  const websiteNode = {
    "@type": "WebSite",
    "@id": `${SITE_META.url}/#website`,
    url: SITE_META.url,
    name: SITE_META.name,
    description: SITE_META.supportingPhrase,
    inLanguage: "en-IN",
    publisher: { "@id": `${SITE_META.url}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_META.url}/charity-services?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  const webPageNode = {
    "@type": pageType,
    "@id": `${canonical}#webpage`,
    url: canonical,
    name: fullTitle,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${SITE_META.url}/#website` },
    about: { "@id": `${SITE_META.url}/#organization` },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: ogImgUrl,
      width: ogImgW,
      height: ogImgH,
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["main h1", "main h2", "main p"],
    },
  };

  const breadcrumbItems = [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_META.url },
    ...(pathUrl !== "/"
      ? [{ "@type": "ListItem", position: 2, name: title, item: canonical }]
      : []),
  ];

  const breadcrumbNode = {
    "@type": "BreadcrumbList",
    "@id": `${canonical}#breadcrumb`,
    itemListElement: breadcrumbItems,
  };

  const graph = [orgNode, websiteNode, webPageNode, breadcrumbNode];

  if (faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonical}#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    });
  }

  if (includeFocusList) {
    graph.push({
      "@type": "ItemList",
      "@id": `${canonical}#focus-areas`,
      name: "Charitable Focus Areas of Scavex Uplift India Foundation",
      numberOfItems: CHARITABLE_FOCUS_AREAS.length,
      itemListElement: CHARITABLE_FOCUS_AREAS.map((area, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: area.title,
        description: area.note,
        url: `${SITE_META.url}${area.href || "/charity-services"}`,
      })),
    });
  }

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  });

  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="theme-color" content="#123C32" />
  <meta name="application-name" content="${esc(SITE_META.shortName)}" />
  <meta name="apple-mobile-web-app-title" content="${esc(SITE_META.shortName)}" />
  <link rel="icon" href="/favicon.ico" sizes="48x48" />
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
  <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
  <link rel="manifest" href="/site.webmanifest" />
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(description)}" />
  ${noIndex ? '<meta name="robots" content="noindex, nofollow" />' : `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
  <meta name="googlebot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
  <meta name="bingbot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
  <meta name="keywords" content="${esc(allKeywords.join(", "))}, Udumalpet NGO, Tirupur NGO, Coimbatore NGO, Pollachi NGO, Tamil Nadu charitable foundation" />
  <meta name="author" content="${esc(SITE_META.name)}" />
  <meta name="publisher" content="${esc(SITE_META.name)}" />
  <meta name="geo.region" content="IN-TN" />
  <meta name="geo.placename" content="Udumalpet, Tirupur, Coimbatore, Pollachi, Tamil Nadu, India" />
  <meta name="language" content="en-IN" />
  <meta name="distribution" content="global" />
  <meta name="rating" content="general" />
  <link rel="canonical" href="${esc(canonical)}" />
  <link rel="alternate" hreflang="en-IN" href="${esc(canonical)}" />
  <link rel="alternate" hreflang="x-default" href="${esc(canonical)}" />
  <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM-friendly site summary" />
  <link rel="author" href="/humans.txt" />`}
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="en_IN" />
  <meta property="og:site_name" content="${esc(SITE_META.name)}" />
  <meta property="og:title" content="${esc(fullTitle)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${esc(canonical)}" />
  <meta property="og:image" content="${esc(ogImgUrl)}" />
  <meta property="og:image:secure_url" content="${esc(ogImgUrl)}" />
  <meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:width" content="${ogImgW}" />
  <meta property="og:image:height" content="${ogImgH}" />
  <meta property="og:image:alt" content="${esc(ogImgAlt)}" />
  <meta itemprop="image" content="${esc(ogImgUrl)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(fullTitle)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${esc(ogImgUrl)}" />
  <meta name="twitter:image:alt" content="${esc(ogImgAlt)}" />
  <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
  <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="preload" as="style" href="/css/site.css" />
  ${pathUrl === "/" ? `<link rel="preload" as="image" href="${REPRESENTATIVE_IMAGES.heroCommunity.src}" fetchpriority="high" />` : ""}
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Inter:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&family=Michroma&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/css/site.css" />
  ${noIndex ? "" : `<script type="application/ld+json">${jsonLd}</script>`}
</head>
<body class="min-h-screen flex flex-col bg-white text-[#252B29] antialiased selection:bg-[#123C32] selection:text-white">
  ${includeChrome ? '<a href="#main-content" class="skip-link visually-hidden">Skip to main content</a>' : ""}
  ${includeChrome ? headerHtml(activeNav) : ""}
  <main id="main-content" tabindex="-1" class="flex-1 outline-none">${bodyHtml}</main>
  ${includeChrome ? footerHtml() : ""}
  ${includeChrome ? '<script defer src="/js/site.js"></script>' : ""}
  ${scripts.map((s) => `<script defer src="${s}"></script>`).join("\n  ")}
</body>
</html>`;
}

// =============================================================================
// SHARED VISUAL COMPONENTS RENDERED TO CLEAN HTML
// =============================================================================

const PILLAR_VISUAL_MAP = {
  "01": { img: REPRESENTATIVE_IMAGES.educationSkills, ids: ["education-skill-development"], purpose: "Education and Skill Development", anchor: "/charity-services#education-skill-development" },
  "02": { img: REPRESENTATIVE_IMAGES.humanitarianSupport, ids: ["social-welfare-humanitarian", "civic-responsibility-political-awareness"], purpose: "Social Welfare and Humanitarian Relief", anchor: "/charity-services#social-welfare-humanitarian" },
  "03": { img: REPRESENTATIVE_IMAGES.environmentAgriculture, ids: ["environmental-sustainability", "agriculture-rural-development"], purpose: "Environmental Sustainability", anchor: "/charity-services#environmental-sustainability" },
  "04": { img: REPRESENTATIVE_IMAGES.womenWelfare, ids: ["women-welfare-entrepreneurship"], purpose: "Women Welfare", anchor: "/charity-services#women-welfare-entrepreneurship" },
  "05": { img: REPRESENTATIVE_IMAGES.healthcareWellbeing, ids: ["healthcare-public-wellbeing"], purpose: "Healthcare Awareness", anchor: "/charity-services#healthcare-public-wellbeing" },
  "06": { img: REPRESENTATIVE_IMAGES.culturalHeritage, ids: ["cultural-spiritual-heritage"], purpose: "Cultural and Spiritual Heritage", anchor: "/charity-services#cultural-spiritual-heritage" },
  "07": { img: REPRESENTATIVE_IMAGES.cricketDevelopment, img2: REPRESENTATIVE_IMAGES.scienceInnovation, ids: ["sports-yoga-cricket", "cricket-institutional-collaboration", "science-innovation-research"], purpose: "Sports and Cricket Development", anchor: "/charity-services#sports-yoga-cricket" },
};

function guideBannerHtml(badge, steps) {
  return `
  <div class="rounded-2xl bg-[#EAF0E9]/85 border border-[#087D58]/20 px-4 py-3.5 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs">
    <span class="inline-flex items-center gap-2 font-bold uppercase tracking-[0.14em] text-[#087D58] shrink-0">
      <span class="w-2 h-2 rounded-full bg-[#C6A052]" aria-hidden="true"></span>
      <span>${esc(badge)}</span>
    </span>
    <ol class="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[#123C32]">
      ${steps
        .map(
          (st, idx) =>
            `<li class="inline-flex items-center gap-2"><span class="w-5 h-5 rounded-full bg-white border border-[#087D58]/30 font-mono text-[10px] font-bold text-[#087D58] inline-flex items-center justify-center shrink-0">${idx + 1}</span><span>${esc(st)}</span></li>`
        )
        .join("")}
    </ol>
  </div>`;
}

function charterMatrixHtml() {
  const clauseTabs = CHARTER_CLAUSES.map(
    (c, idx) => `
    <button type="button" role="tab" data-clause-btn="${c.clauseNumber}" aria-selected="${idx === 0 ? "true" : "false"}" class="inline-flex items-center gap-2.5 min-h-[46px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all bg-white text-[#123C32] border border-[#123C32]/15 hover:bg-[#EAF0E9]">
      <span class="px-2 py-0.5 rounded font-mono text-[11px] font-bold bg-[#EAF0E9] text-[#087D58]">${c.clauseNumber}</span>
      <span>${esc(c.shortLabel)}</span>
    </button>`
  ).join("");

  const clausePanels = CHARTER_CLAUSES.map(
    (clause, idx) => `
    <div data-clause-panel="${clause.clauseNumber}" ${idx !== 0 ? "hidden" : ""} class="rounded-3xl bg-white border border-[#123C32]/12 shadow-[0_16px_44px_rgba(18,60,50,0.06)] overflow-hidden">
      <div aria-hidden="true" class="h-1 w-full bg-gradient-to-r from-[#087D58] via-[#C6A052] to-[#123C32]"></div>
      <div class="px-6 py-5 sm:px-9 bg-[#F8F7F2] border-b border-[#123C32]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="space-y-1">
          <span class="inline-block font-mono text-xs font-bold uppercase tracking-widest text-[#087D58]">Charter Object Clause ${clause.clauseNumber} of 04</span>
          <h3 class="font-display font-bold text-2xl text-[#123C32]">${esc(clause.title)}</h3>
          <p class="text-xs sm:text-sm text-[#252B29]/75">${esc(clause.subtitle)}</p>
        </div>
        <span class="px-3.5 py-1.5 rounded-full bg-white border border-[#C6A052]/40 text-xs font-bold text-[#8B6821] shrink-0 self-start sm:self-center">${clause.modules.length} Activity Domains</span>
      </div>
      <div class="p-6 sm:p-8 grid md:grid-cols-2 gap-5">
        ${clause.modules
          .map(
            (mod) => `
          <article class="rounded-2xl bg-[#F8F7F2]/80 border border-[#123C32]/10 p-5 flex flex-col justify-between gap-4 hover:bg-white hover:border-[#087D58]/30 hover:shadow-md transition-all">
            <div class="space-y-3.5">
              <div class="flex flex-col sm:flex-row sm:items-start gap-3.5 sm:gap-4">
                <div class="relative w-16 h-16 sm:w-18 sm:h-18 rounded-xl overflow-hidden border border-[#123C32]/10 shrink-0 bg-[#EAF0E9]">
                  <img src="${mod.image.src}" alt="${esc(mod.image.alt)}" loading="lazy" class="w-full h-full object-cover" />
                </div>
                <div class="space-y-1 min-w-0">
                  <span class="inline-block font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#EAF0E9] text-[#087D58]">OBJECT ${mod.code}</span>
                  <h4 class="font-display font-bold text-base sm:text-lg text-[#123C32] leading-snug">${esc(mod.title)}</h4>
                  <p class="text-xs text-[#252B29]/80 leading-relaxed">${esc(mod.summary)}</p>
                </div>
              </div>
              <ul class="grid sm:grid-cols-2 gap-2">
                ${mod.activities
                  .map(
                    (a) =>
                      `<li class="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-[#123C32]/10 text-xs font-semibold text-[#123C32]"><span class="text-[#087D58]" aria-hidden="true">&#10003;</span><span>${esc(a)}</span></li>`
                  )
                  .join("")}
              </ul>
              ${
                mod.legalNote
                  ? `<div class="px-3 py-2 rounded-lg bg-[#FAF6EC] border border-[#C6A052]/40 text-[11px] text-[#252B29]/80">${esc(mod.legalNote)}</div>`
                  : ""
              }
            </div>
            <div class="pt-3 border-t border-[#123C32]/10 flex items-center justify-between">
              <a href="${mod.serviceHref}" class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#087D58] hover:text-[#123C32]">Explore Service Category &rarr;</a>
              <a href="/join-with-us" class="text-[11px] font-semibold text-[#252B29]/70 hover:text-[#123C32] underline">Volunteer</a>
            </div>
          </article>`
          )
          .join("")}
      </div>
      <div class="px-6 py-4 sm:px-9 bg-[#F8F7F2]/75 border-t border-[#123C32]/10 flex flex-wrap items-center justify-between gap-3">
        <button type="button" data-clause-step="prev" class="min-h-[40px] px-4 py-1.5 rounded-lg bg-white border border-[#123C32]/15 text-xs font-bold text-[#123C32] hover:bg-[#EAF0E9]">&larr; Previous Clause</button>
        <span class="text-xs font-semibold text-[#252B29]/70">Clause ${clause.clauseNumber} of 04</span>
        <button type="button" data-clause-step="next" class="min-h-[40px] px-4 py-1.5 rounded-lg bg-[#123C32] text-white text-xs font-bold hover:bg-[#087D58]">Next Clause &rarr;</button>
      </div>
    </div>`
  ).join("");

  return `
  <div data-charter-matrix class="space-y-6">
    ${guideBannerHtml("How to Inspect Charter Objects", [
      "Choose Clause 01–04 below (or click View All 4 Clauses)",
      "Review the activity domains shown directly inside the card",
      "Use Next / Previous Clause at the bottom to step sequentially",
    ])}
    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div role="tablist" aria-label="Official Foundation Charter Clauses" class="flex flex-wrap gap-2.5">${clauseTabs}</div>
      <div class="flex flex-wrap items-center gap-3">
        <span data-clause-status class="text-xs font-bold text-[#087D58] px-3 py-1.5 rounded-lg bg-[#EAF0E9]">Active: Charter Clause 01 of 04</span>
        <button type="button" data-clause-all aria-pressed="false" class="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border bg-white text-[#123C32] border-[#123C32]/20 hover:bg-[#F8F7F2]">
          <span data-all-label>View All 4 Clauses</span>
        </button>
      </div>
    </div>
    <div class="space-y-8">${clausePanels}</div>
  </div>`;
}

function synergyWheelHtml() {
  const cx = 190, cy = 190, r = 128;
  const nodes = ABOUT_PILLARS.map((pillar, idx) => {
    const angle = (idx * 2 * Math.PI) / ABOUT_PILLARS.length - Math.PI / 2;
    return { ...pillar, x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  });

  return `
  <div data-synergy-wheel class="rounded-3xl bg-gradient-to-br from-white via-[#F8F7F2] to-[#EAF0E9]/70 border border-[#123C32]/12 p-5 sm:p-8 lg:p-10 shadow-sm space-y-6">
    ${guideBannerHtml("How to Explore Core Objectives", [
      "Click any objective row or wheel node (01–07)",
      "Desktop updates the sticky panel right beside your view; mobile expands directly below the item you tapped",
      "Use Explore Services or Support Objective to take action",
    ])}
    <div class="grid lg:grid-cols-12 gap-8 items-start">
      <div class="lg:col-span-5 space-y-5">
        <div class="flex flex-col items-center rounded-2xl bg-white/95 border border-[#123C32]/12 p-4 shadow-2xs">
          <svg viewBox="0 0 380 380" class="w-full max-w-[230px] sm:max-w-[260px] h-auto select-none" role="img" aria-label="Interactive diagram of Scavex Uplift India Foundation seven pillars">
            <circle cx="${cx}" cy="${cy}" r="${r + 22}" fill="none" stroke="#C6A052" stroke-opacity="0.3" stroke-dasharray="4 6" stroke-width="1.2"/>
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#087D58" stroke-opacity="0.24" stroke-width="1.5"/>
            <circle cx="${cx}" cy="${cy}" r="60" fill="#FFFFFF" stroke="#C6A052" stroke-width="2"/>
            ${nodes
              .map(
                (n) =>
                  `<line data-pillar-line="${n.number}" x1="${cx}" y1="${cy}" x2="${n.x.toFixed(1)}" y2="${n.y.toFixed(1)}" stroke="#123C32" stroke-opacity="0.16" stroke-width="1.2"/>`
              )
              .join("")}
            <text x="${cx}" y="${cy - 7}" text-anchor="middle" fill="#123C32" font-size="12" font-weight="800" letter-spacing="1.4">SCAVEX</text>
            <text x="${cx}" y="${cy + 9}" text-anchor="middle" fill="#087D58" font-size="9" font-weight="700" letter-spacing="1.1">7 PILLARS</text>
            <text x="${cx}" y="${cy + 22}" text-anchor="middle" fill="#8B6821" font-size="8" font-weight="600">SELECT NODE</text>
            ${nodes
              .map(
                (n) =>
                  `<g data-pillar-node="${n.number}" tabindex="0" role="button" aria-label="Select Objective ${n.number}: ${esc(n.title)}" class="cursor-pointer outline-none"><circle cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="23" fill="#FFFFFF" stroke="#087D58" stroke-width="1.6"/><text x="${n.x.toFixed(1)}" y="${(n.y + 4).toFixed(1)}" text-anchor="middle" fill="#123C32" font-size="11.5" font-weight="800" font-family="monospace">${n.number}</text></g>`
              )
              .join("")}
          </svg>
        </div>

        <div class="space-y-3.5 sm:space-y-3">
          ${ABOUT_PILLARS.map((p, idx) => {
            const vm = PILLAR_VISUAL_MAP[p.number];
            return `
            <div class="rounded-2xl overflow-hidden border border-[#123C32]/14 bg-white shadow-2xs">
              <button type="button" data-pillar-pill="${p.number}" aria-expanded="${idx === 0 ? "true" : "false"}" class="w-full text-left px-4 py-4 flex items-start justify-between gap-3 transition-colors hover:bg-[#EAF0E9]/60">
                <span class="flex items-start gap-3 min-w-0 flex-1">
                  <span class="w-8 h-8 rounded-lg bg-[#EAF0E9] text-[#087D58] font-mono text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5">${p.number}</span>
                  <span class="font-display font-bold text-sm sm:text-[15px] leading-snug break-words">${esc(p.title)}</span>
                </span>
                <span class="flex items-center gap-1.5 shrink-0 pt-0.5">
                  <span data-pillar-active-badge class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FAF6EC] text-[#8B6821] border border-[#C6A052]/40">${idx === 0 ? "Viewing" : "Inspect"}</span>
                  <span data-pillar-chevron class="text-xs font-bold" aria-hidden="true">${idx === 0 ? "&#9662;" : "&#9656;"}</span>
                </span>
              </button>
              <div data-pillar-inline="${p.number}" ${idx !== 0 ? "hidden" : ""} class="lg:hidden p-4 sm:p-5 bg-[#F8F7F2] border-t border-[#123C32]/12 space-y-4">
                <div class="relative h-44 rounded-xl overflow-hidden border border-[#123C32]/10">
                  <img src="${vm.img.src}" alt="${esc(vm.img.alt)}" loading="lazy" class="w-full h-full object-cover" />
                  <span class="absolute bottom-2.5 left-2.5 px-3 py-1 rounded-full bg-white/95 text-[11px] font-bold text-[#123C32]">Objective ${p.number} of 07</span>
                </div>
                <p class="text-sm text-[#252B29]/90 leading-relaxed">${esc(p.summary)}</p>
                <ul class="space-y-2">
                  ${p.objectives
                    .map(
                      (o) =>
                        `<li class="flex items-start gap-2.5 text-xs sm:text-sm text-[#252B29]/85 p-2.5 rounded-xl bg-white border border-[#123C32]/8"><span class="text-[#087D58] font-bold shrink-0" aria-hidden="true">&#10003;</span><span class="leading-relaxed">${esc(o)}</span></li>`
                    )
                    .join("")}
                </ul>
                <div class="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <a href="${vm.anchor}" class="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#123C32] text-white text-xs font-bold text-center">Explore in Charity Services &rarr;</a>
                  <a href="/funds-and-donations?purpose=${encodeURIComponent(vm.purpose)}#donation-form" class="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-xl bg-white border border-[#C6A052] text-[#123C32] text-xs font-bold text-center">Support This Objective</a>
                </div>
              </div>
            </div>`;
          }).join("")}
        </div>
      </div>

      <div class="hidden lg:block lg:col-span-7 lg:sticky lg:top-28">
        ${ABOUT_PILLARS.map((p, idx) => {
          const vm = PILLAR_VISUAL_MAP[p.number];
          return `
          <div data-pillar-panel="${p.number}" ${idx !== 0 ? "hidden" : ""} class="rounded-3xl bg-white border border-[#123C32]/15 shadow-[0_18px_46px_rgba(18,60,50,0.08)] overflow-hidden">
            <div aria-hidden="true" class="h-1.5 w-full bg-gradient-to-r from-[#087D58] via-[#C6A052] to-[#123C32]"></div>
            <div class="relative h-60 overflow-hidden bg-[#EAF0E9]">
              <img src="${vm.img.src}" alt="${esc(vm.img.alt)}" loading="lazy" class="w-full h-full object-cover" />
              <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-t from-[#123C32]/75 via-[#123C32]/20 to-transparent"></div>
              <div class="absolute bottom-4 left-6 right-6 flex items-end justify-between gap-4">
                <div>
                  <span class="inline-block px-3 py-1 rounded-full bg-white/95 text-[#087D58] text-xs font-bold uppercase tracking-wider mb-1.5">Objective ${p.number} of 07</span>
                  <h3 class="font-display font-bold text-2xl text-white leading-tight">${esc(p.title)}</h3>
                </div>
              </div>
            </div>
            <div class="p-7 space-y-5">
              <p class="font-editorial italic text-xl text-[#123C32] border-l-2 border-[#C6A052] pl-4 leading-snug">${esc(p.summary)}</p>
              <div class="space-y-2.5">
                <p class="text-xs font-bold uppercase tracking-[0.16em] text-[#087D58]">Stated Institutional Objectives</p>
                <ul class="space-y-2">
                  ${p.objectives
                    .map(
                      (o) =>
                        `<li class="flex items-start gap-2.5 text-sm text-[#252B29]/90 p-2.5 rounded-xl bg-[#F8F7F2] border border-[#123C32]/8"><span class="text-[#087D58] font-bold" aria-hidden="true">&#10003;</span><span>${esc(o)}</span></li>`
                    )
                    .join("")}
                </ul>
              </div>
              <div class="pt-3 border-t border-[#123C32]/10 flex flex-wrap items-center justify-between gap-3">
                <div class="flex flex-wrap gap-2.5">
                  <a href="${vm.anchor}" class="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-xl bg-[#123C32] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#087D58]">Explore in Charity Services &rarr;</a>
                  <a href="/funds-and-donations?purpose=${encodeURIComponent(vm.purpose)}#donation-form" class="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-xl bg-white border border-[#C6A052] text-[#123C32] text-xs font-bold uppercase tracking-wider hover:bg-[#FAF6EC]">Support Objective</a>
                </div>
                <div class="flex items-center gap-2">
                  <button type="button" data-pillar-step="prev" aria-label="Previous Objective" class="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#F8F7F2] border border-[#123C32]/15 text-xs font-bold text-[#123C32] hover:bg-[#EAF0E9]">&larr; Prev</button>
                  <button type="button" data-pillar-step="next" aria-label="Next Objective" class="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#F8F7F2] border border-[#123C32]/15 text-xs font-bold text-[#123C32] hover:bg-[#EAF0E9]">Next &rarr;</button>
                </div>
              </div>
            </div>
          </div>`;
        }).join("")}
      </div>
    </div>
  </div>`;
}

function mandateScopeChartHtml() {
  const palette = ["#123C32", "#087D58", "#C6A052", "#1E5B4C", "#2F9E77", "#A98234", "#0F4D3F", "#47B089", "#8B6821", "#252B29", "#087D58"];
  const totalSubs = CHARITY_CATEGORIES.reduce((s, c) => s + c.subcategories.length, 0);
  const maxCount = Math.max(...CHARITY_CATEGORIES.map((c) => c.subcategories.length));
  const radius = 82;
  const circ = 2 * Math.PI * radius;
  let running = 0;

  const ringCircles = CHARITY_CATEGORIES.map((cat, idx) => {
    const seg = (cat.subcategories.length / totalSubs) * circ;
    const offset = -running;
    running += seg;
    return `<circle cx="120" cy="120" r="${radius}" fill="transparent" stroke="${palette[idx % palette.length]}" stroke-width="26" stroke-dasharray="${Math.max(seg - 2, 1).toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" data-cat-select="${cat.id}" class="cursor-pointer"/>`;
  }).join("");

  return `
  <div data-mandate-chart class="rounded-3xl bg-white border border-[#123C32]/12 shadow-[0_18px_50px_rgba(18,60,50,0.06)] p-6 sm:p-10 space-y-6">
    ${guideBannerHtml("Interactive Chart Guide", [
      "Switch between Bars, Ring, or Table views",
      "Click or hover any category on the left to load its preview card right beside it",
      "On mobile, tapping a row opens the preview card directly below",
    ])}
    <div class="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      <div class="lg:col-span-7 space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#123C32]/10">
          <div>
            <h3 class="font-display font-bold text-lg text-[#123C32]">Charitable Mandate Scope (${totalSubs} Stated Focus Areas)</h3>
            <p class="text-xs text-[#252B29]/70">Factual distribution of initiatives defined across our ${CHARITY_CATEGORIES.length} directory categories</p>
          </div>
          <div role="group" aria-label="Chart view format" class="inline-flex rounded-xl bg-[#F8F7F2] p-1 border border-[#123C32]/10">
            <button type="button" data-chart-mode="bar" aria-pressed="true" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#123C32] text-white">Bars</button>
            <button type="button" data-chart-mode="donut" aria-pressed="false" class="px-3 py-1.5 rounded-lg text-xs font-bold text-[#123C32]">Ring</button>
            <button type="button" data-chart-mode="table" aria-pressed="false" class="px-3 py-1.5 rounded-lg text-xs font-bold text-[#123C32]">Table</button>
          </div>
        </div>

        <figure data-chart-view="bar" class="space-y-2.5">
          ${CHARITY_CATEGORIES.map((cat) => {
            const pct = Math.round((cat.subcategories.length / maxCount) * 100);
            return `
            <button type="button" data-cat-select="${cat.id}" class="w-full text-left p-2.5 rounded-xl border border-transparent hover:bg-[#F8F7F2] transition-colors">
              <div class="flex flex-wrap items-baseline justify-between text-xs font-semibold mb-1.5 gap-x-2 gap-y-0.5">
                <span class="text-[#123C32] leading-snug"><span class="font-mono text-[#087D58] mr-1.5">${cat.number}.</span>${esc(cat.title)}</span>
                <span class="font-mono font-bold text-[#087D58] shrink-0">${cat.subcategories.length} initiatives</span>
              </div>
              <div class="h-2.5 w-full rounded-full bg-[#EAF0E9] overflow-hidden">
                <div style="width:${pct}%" class="h-full rounded-full bg-gradient-to-r from-[#123C32] via-[#087D58] to-[#C6A052]"></div>
              </div>
            </button>`;
          }).join("")}
        </figure>

        <div data-chart-view="donut" hidden class="grid sm:grid-cols-12 gap-6 items-center py-2">
          <div class="sm:col-span-6 flex justify-center">
            <svg viewBox="0 0 240 240" class="w-56 h-56" role="img" aria-label="Ring chart across ${CHARITY_CATEGORIES.length} charity categories">
              <g transform="rotate(-90 120 120)">${ringCircles}</g>
              <text data-ring-count x="120" y="112" text-anchor="middle" fill="#123C32" font-size="26" font-weight="800">10</text>
              <text data-ring-cat x="120" y="132" text-anchor="middle" fill="#087D58" font-size="10" font-weight="700">CATEGORY 01</text>
              <text x="120" y="148" text-anchor="middle" fill="#252B29" font-size="9">of ${totalSubs} areas</text>
            </svg>
          </div>
          <div class="sm:col-span-6 space-y-1.5">
            ${CHARITY_CATEGORIES.map((cat, idx) => {
              const pct = ((cat.subcategories.length / totalSubs) * 100).toFixed(1);
              return `<button type="button" data-cat-select="${cat.id}" class="w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg border border-transparent text-xs text-left hover:bg-[#F8F7F2]"><span class="flex items-center gap-2 min-w-0"><span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${palette[idx % palette.length]}"></span><span class="leading-snug">${esc(cat.title)}</span></span><span class="font-mono shrink-0">${pct}%</span></button>`;
            }).join("")}
          </div>
        </div>

        <div data-chart-view="table" hidden class="overflow-x-auto rounded-xl border border-[#123C32]/12">
          <table class="w-full text-xs sm:text-sm text-left">
            <thead class="bg-[#F8F7F2] text-[#123C32] text-xs uppercase"><tr><th scope="col" class="p-3">Code</th><th scope="col" class="p-3">Category</th><th scope="col" class="p-3 text-right">Focus Areas</th></tr></thead>
            <tbody>
              ${CHARITY_CATEGORIES.map(
                (cat) =>
                  `<tr data-cat-select="${cat.id}" class="border-t border-[#123C32]/10 cursor-pointer hover:bg-[#F8F7F2]"><td class="p-3 font-mono text-[#087D58]">${cat.number}</td><td class="p-3 text-[#123C32]">${esc(cat.title)}</td><td class="p-3 text-right font-mono font-bold text-[#123C32]">${cat.subcategories.length}</td></tr>`
              ).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div data-cat-inspector-wrap class="lg:col-span-5 lg:sticky lg:top-28">
        ${CHARITY_CATEGORIES.map(
          (cat, idx) => `
          <div data-cat-detail="${cat.id}" data-count="${cat.subcategories.length}" data-number="${cat.number}" ${idx !== 0 ? "hidden" : ""} class="rounded-2xl bg-[#F8F7F2] border border-[#C6A052]/40 overflow-hidden shadow-sm">
            <div class="relative h-48">
              <img src="${cat.image.src}" alt="${esc(cat.image.alt)}" loading="lazy" class="w-full h-full object-cover" />
              <span class="absolute bottom-3 left-4 px-3 py-1 rounded-full bg-white/95 text-[11px] font-bold text-[#123C32]">Category ${cat.number} • ${cat.subcategories.length} Subcategories</span>
            </div>
            <div class="p-6 space-y-4">
              <div class="flex items-start justify-between gap-2">
                <h4 class="font-display font-bold text-xl text-[#123C32]">${esc(cat.title)}</h4>
                <div class="flex items-center gap-1 shrink-0">
                  <button type="button" data-cat-step="prev" aria-label="Previous Category" class="w-8 h-8 rounded-lg bg-white border border-[#123C32]/15 text-xs font-bold text-[#123C32] hover:bg-[#EAF0E9]">&larr;</button>
                  <button type="button" data-cat-step="next" aria-label="Next Category" class="w-8 h-8 rounded-lg bg-white border border-[#123C32]/15 text-xs font-bold text-[#123C32] hover:bg-[#EAF0E9]">&rarr;</button>
                </div>
              </div>
              <p class="text-sm text-[#252B29]/85 leading-relaxed">${esc(cat.description)}</p>
              <div class="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto pr-1">
                ${cat.subcategories.map((s, sIdx) => `<span class="px-2.5 py-1 rounded-md bg-white border border-[#123C32]/12 text-[11px] font-medium text-[#123C32]"><strong class="font-mono text-[#087D58] mr-1">${String(sIdx + 1).padStart(2, "0")}.</strong>${esc(s)}</span>`).join("")}
              </div>
              <div class="pt-2 flex flex-wrap gap-4 border-t border-[#123C32]/10">
                <a href="/charity-services#${cat.id}" class="text-xs font-bold uppercase tracking-wider text-[#087D58] hover:text-[#123C32]">Explore Category &rarr;</a>
                <a href="/funds-and-donations?purpose=${encodeURIComponent(cat.donationCategory)}" class="text-xs font-bold uppercase tracking-wider text-[#8B6821] hover:text-[#123C32]">Fund This Area &rarr;</a>
              </div>
            </div>
          </div>`
        ).join("")}
      </div>
    </div>
  </div>`;
}

// =============================================================================
// GENERATE ALL 9 HTML PAGES INTO public/
// =============================================================================

const totalCats = CHARITY_CATEGORIES.length;
const totalSubs = CHARITY_CATEGORIES.reduce((s, c) => s + c.subcategories.length, 0);

// Compute global #01..#87 numbering across all 11 categories so every single objective stands highlighted
let runningObjIndex = 0;
const ENRICHED_CATEGORIES = CHARITY_CATEGORIES.map((cat, cIdx) => {
  const startNum = runningObjIndex + 1;
  const items = cat.subcategories.map((sub, sIdx) => {
    runningObjIndex += 1;
    return {
      globalNumber: String(runningObjIndex).padStart(2, "0"),
      localNumber: String(sIdx + 1).padStart(2, "0"),
      title: sub,
    };
  });
  const endNum = runningObjIndex;
  const accents = ["border-l-[#087D58]", "border-l-[#C6A052]", "border-l-[#123C32]"];
  const badges = [
    "bg-[#EAF0E9] text-[#087D58] border-[#087D58]/25",
    "bg-[#FAF6EC] text-[#8B6821] border-[#C6A052]/40",
    "bg-[#123C32] text-[#E9D8AE] border-[#123C32]",
  ];
  return {
    ...cat,
    startLabel: String(startNum).padStart(2, "0"),
    endLabel: String(endNum).padStart(2, "0"),
    accentClass: accents[cIdx % accents.length],
    badgeClass: badges[cIdx % badges.length],
    indexedItems: items,
  };
});

function all87ObjectivesSectionHtml() {
  const filterChips = ENRICHED_CATEGORIES.map(
    (c) =>
      `<button type="button" data-87-filter="${c.id}" aria-pressed="false" class="min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-semibold bg-white text-[#123C32] border border-[#123C32]/15 hover:bg-[#EAF0E9] transition-colors"><span class="font-mono text-[#087D58] mr-1">${c.number}.</span>${esc(c.title)} <span class="opacity-70">(${c.indexedItems.length})</span></button>`
  ).join("");

  const groupsHtml = ENRICHED_CATEGORIES.map((cat) => {
    const donateHref = `/funds-and-donations?purpose=${encodeURIComponent(cat.donationCategory)}#donation-form`;
    return `
    <article data-87-group="${cat.id}" class="rounded-3xl bg-white border border-[#123C32]/14 shadow-[0_14px_40px_rgba(18,60,50,0.06)] overflow-hidden">
      <div aria-hidden="true" class="h-1.5 w-full bg-gradient-to-r from-[#123C32] via-[#087D58] to-[#C6A052]"></div>
      <div class="p-5 sm:p-7 bg-[#F8F7F2] border-b border-[#123C32]/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div class="flex items-start sm:items-center gap-4">
          <div class="w-16 h-16 rounded-2xl overflow-hidden border border-[#123C32]/12 shrink-0 bg-[#EAF0E9]">
            <img src="${cat.image.src}" alt="${esc(cat.image.alt)}" loading="lazy" class="w-full h-full object-cover" />
          </div>
          <div class="space-y-1">
            <div class="flex flex-wrap items-center gap-2">
              <span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold border ${cat.badgeClass}">CATEGORY ${cat.number}</span>
              <span class="inline-block px-2.5 py-0.5 rounded-full bg-white border border-[#C6A052]/40 text-[11px] font-mono font-bold text-[#8B6821]">Objectives #${cat.startLabel}&ndash;#${cat.endLabel}</span>
            </div>
            <h3 class="font-display font-bold text-xl sm:text-2xl text-[#123C32]">${esc(cat.title)}</h3>
            <p class="text-xs sm:text-sm text-[#252B29]/75">${esc(cat.description)}</p>
          </div>
        </div>
        <div class="flex flex-wrap gap-2.5 shrink-0">
          <a href="/charity-services#${cat.id}" class="inline-flex items-center justify-center min-h-[42px] px-4 py-2 rounded-xl bg-white border border-[#123C32]/15 text-xs font-bold uppercase tracking-wider text-[#123C32] hover:bg-[#EAF0E9]">Full Details &rarr;</a>
          <a href="${donateHref}" class="inline-flex items-center justify-center min-h-[42px] px-4 py-2 rounded-xl bg-[#123C32] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#087D58]">Fund Area</a>
        </div>
      </div>

      <div class="p-5 sm:p-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        ${cat.indexedItems
          .map(
            (obj) => `
          <div data-87-item data-87-title="${esc(obj.title)} ${esc(cat.title)}" class="obj-tile-highlight rounded-2xl bg-[#F8F7F2]/90 border border-[#123C32]/12 border-l-4 ${cat.accentClass} p-4 sm:p-5 flex flex-col justify-between gap-3">
            <div class="space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-[#C6A052]/45 font-mono text-[11px] font-bold text-[#123C32] shadow-2xs">OBJECTIVE #${obj.globalNumber}</span>
                <span class="text-[10px] font-mono font-bold uppercase tracking-wider text-[#087D58]">Cat ${cat.number} &bull; ${obj.localNumber}</span>
              </div>
              <h4 class="font-display font-bold text-base text-[#123C32] leading-snug">${esc(obj.title)}</h4>
            </div>
            <div class="pt-2.5 border-t border-[#123C32]/10 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider">
              <a href="/charity-services#${cat.id}" class="text-[#087D58] hover:text-[#123C32]">Inspect Category &rarr;</a>
              <a href="${donateHref}" class="text-[#8B6821] hover:text-[#123C32]">Support</a>
            </div>
          </div>`
          )
          .join("")}
      </div>
    </article>`;
  }).join("");

  return `
  <div data-all87-explorer class="space-y-7 sm:space-y-9">
    ${guideBannerHtml("All 87 Stated Objectives Highlighted", [
      "Browse each numbered objective (#01–#87) inside its own highlighted card",
      "Use the Category Filter buttons or search box below to isolate any focus area",
      "Click Inspect Category or Support on any card to explore or contribute",
    ])}
    <div class="rounded-3xl bg-white border border-[#123C32]/15 p-5 sm:p-6 shadow-sm space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div class="relative flex-1">
          <label for="home-87-search" class="visually-hidden">Filter all 87 objectives</label>
          <input id="home-87-search" data-87-search type="search" placeholder="Filter all 87 objectives (e.g., yoga, space, farming, cricket, civic, disaster)..." class="field-control text-sm" />
        </div>
        <span data-87-count class="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#EAF0E9] border border-[#087D58]/25 text-xs font-bold text-[#123C32] shrink-0">Showing ${totalSubs} of ${totalSubs} Highlighted Objectives</span>
      </div>
      <div role="region" aria-label="Filter objectives by category" class="flex flex-wrap gap-2.5">
        <button type="button" data-87-filter="all" aria-pressed="true" class="min-h-[42px] px-4 py-2 rounded-xl text-xs font-bold bg-[#123C32] text-white border border-[#C6A052]">All ${totalSubs} Objectives</button>
        ${filterChips}
      </div>
    </div>
    <div data-87-empty hidden class="rounded-3xl bg-white border border-[#123C32]/15 p-10 text-center space-y-2">
      <p class="font-display font-bold text-xl text-[#123C32]">No Matching Objectives Found</p>
      <p class="text-sm text-[#252B29]/75">Try clearing your keyword or selecting All ${totalSubs} Objectives above.</p>
    </div>
    <div class="space-y-8 sm:space-y-10">${groupsHtml}</div>
  </div>`;
}

const RAZORPAY_ME_URL = "https://razorpay.me/@scavexupliftindiafoundation";

// 1. HOME (public/index.html)
const homeBody = `
<section class="relative pt-24 pb-14 sm:pt-32 sm:pb-22 light-mesh-hero overflow-hidden border-b border-[#123C32]/10">
  <div aria-hidden="true" class="absolute inset-0 light-institutional-grid opacity-75 pointer-events-none"></div>
  <div class="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8">
    <div class="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      <div class="lg:col-span-6 space-y-6">
        <div class="rounded-2xl bg-white/95 border border-[#123C32]/12 border-l-4 border-l-[#087D58] px-5 py-4 sm:px-6 sm:py-5 shadow-[0_10px_30px_rgba(18,60,50,0.05)] inline-flex flex-col items-center text-center sm:items-start sm:text-left w-full sm:w-auto">
          <img src="/images/scavex-logo.webp" alt="Scavex Uplift India Foundation Official Logo" width="1560" height="463" fetchpriority="high" class="h-11 sm:h-13 w-auto object-contain" />
          <p class="font-brand mt-1.5 text-[10px] sm:text-xs font-bold uppercase text-[#123C32] tracking-[0.08em] sm:tracking-[0.14em] leading-tight">SCAVEX UPLIFT INDIA FOUNDATION</p>
          <p class="font-editorial italic text-lg sm:text-xl font-semibold text-[#087D58] mt-0.5 leading-tight">${esc(SITE_META.tagline)}</p>
        </div>

        <h1 class="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] text-[#123C32] leading-[1.13] tracking-tight">Scavex Uplift India Foundation: <span class="text-[#087D58]">Uplift India</span> in Udumalpet, Tirupur &amp; Coimbatore</h1>
        <div class="space-y-3 text-[15px] sm:text-[17px] text-[#252B29]/85 leading-relaxed">
          <p><span class="font-brand text-[0.82em] text-[#123C32]">SCAVEX UPLIFT INDIA FOUNDATION</span> (<strong>Uplift India</strong> / <strong>Scavex Foundation</strong>) is a private, non-government community outreach unit based in Erippalayam, Udumalpet (642126), serving Tirupur, Coimbatore, Pollachi, and Tamil Nadu with local enterprise mentoring, welfare drives, and state/central scheme paperwork checklists.</p>
          <p class="text-[#123C32] font-medium">We are an independent social initiative — never a state or central government agency — dedicated to honest awareness, skill building, sustainability, and community empowerment.</p>
        </div>
        <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
          <a href="/funds-and-donations" class="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 sm:px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-xs sm:text-sm tracking-[0.06em] sm:tracking-[0.08em] uppercase hover:opacity-95 shadow-md text-center">SUPPORT OUR MISSION &rarr;</a>
          <a href="/about" class="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 sm:px-7 py-3.5 rounded-xl bg-white border-2 border-[#C6A052] text-[#123C32] font-bold text-xs sm:text-sm tracking-[0.06em] sm:tracking-[0.08em] uppercase hover:bg-[#FAF6EC] shadow-sm text-center">EXPLORE OUR MANDATE &nearr;</a>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <a href="${RAZORPAY_ME_URL}" target="_blank" rel="noopener noreferrer" class="p-3.5 rounded-xl bg-white/90 border border-[#123C32]/12 hover:border-[#087D58] transition-all flex sm:block items-center justify-between gap-2"><p class="font-display font-bold text-xs sm:text-sm text-[#123C32]">For Donors &rarr;</p><p class="text-[11px] text-[#252B29]/75 sm:mt-0.5">Direct Razorpay Portal</p></a>
          <a href="/join-with-us" class="p-3.5 rounded-xl bg-white/90 border border-[#123C32]/12 hover:border-[#087D58] transition-all flex sm:block items-center justify-between gap-2"><p class="font-display font-bold text-xs sm:text-sm text-[#123C32]">For Volunteers &rarr;</p><p class="text-[11px] text-[#252B29]/75 sm:mt-0.5">6 Participation Paths</p></a>
          <a href="/charity-services" class="p-3.5 rounded-xl bg-white/90 border border-[#123C32]/12 hover:border-[#087D58] transition-all flex sm:block items-center justify-between gap-2"><p class="font-display font-bold text-xs sm:text-sm text-[#123C32]">Service Charter &rarr;</p><p class="text-[11px] text-[#252B29]/75 sm:mt-0.5">${totalCats} Categories • ${totalSubs} Areas</p></a>
        </div>
      </div>

      <div class="lg:col-span-6">
        <div class="grid grid-cols-12 gap-3.5">
          <figure class="col-span-12 rounded-3xl overflow-hidden bg-white p-2 border border-[#123C32]/12 shadow-lg">
            <div class="relative rounded-2xl overflow-hidden h-[220px] sm:h-[300px]">
              <img src="${REPRESENTATIVE_IMAGES.heroCommunity.src}" alt="${esc(REPRESENTATIVE_IMAGES.heroCommunity.alt)}" fetchpriority="high" class="w-full h-full object-cover" />
            </div>
            <figcaption class="px-3 pt-2.5 pb-1 text-[11px] text-[#252B29]/70 flex flex-wrap items-center justify-between gap-2"><span>${esc(REPRESENTATIVE_IMAGES.heroCommunity.caption)}</span><span class="font-bold text-[#087D58] shrink-0">Representative Visual</span></figcaption>
          </figure>
          <div class="col-span-6 rounded-2xl overflow-hidden bg-white p-1.5 border border-[#123C32]/10 shadow-sm"><div class="relative rounded-xl overflow-hidden h-24 sm:h-36"><img src="${REPRESENTATIVE_IMAGES.educationSkills.src}" alt="${esc(REPRESENTATIVE_IMAGES.educationSkills.alt)}" class="w-full h-full object-cover" /></div></div>
          <div class="col-span-6 rounded-2xl overflow-hidden bg-white p-1.5 border border-[#123C32]/10 shadow-sm"><div class="relative rounded-xl overflow-hidden h-24 sm:h-36"><img src="${REPRESENTATIVE_IMAGES.womenWelfare.src}" alt="${esc(REPRESENTATIVE_IMAGES.womenWelfare.alt)}" class="w-full h-full object-cover" /></div></div>
        </div>
      </div>
    </div>

    <div class="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      <div class="rounded-2xl bg-white/90 border border-[#123C32]/10 p-4 sm:px-5 sm:py-4 shadow-2xs flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4"><span class="font-display font-extrabold text-2xl sm:text-3xl text-[#087D58]">07</span><span class="text-xs sm:text-sm font-semibold text-[#123C32] leading-snug">Institutional Objective Pillars</span></div>
      <div class="rounded-2xl bg-white/90 border border-[#123C32]/10 p-4 sm:px-5 sm:py-4 shadow-2xs flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4"><span class="font-display font-extrabold text-2xl sm:text-3xl text-[#087D58]">${totalCats}</span><span class="text-xs sm:text-sm font-semibold text-[#123C32] leading-snug">Charity Service Categories</span></div>
      <div class="rounded-2xl bg-white/90 border border-[#123C32]/10 p-4 sm:px-5 sm:py-4 shadow-2xs flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4"><span class="font-display font-extrabold text-2xl sm:text-3xl text-[#087D58]">${totalSubs}</span><span class="text-xs sm:text-sm font-semibold text-[#123C32] leading-snug">Stated Focus Initiatives</span></div>
      <div class="rounded-2xl bg-white/90 border border-[#123C32]/10 p-4 sm:px-5 sm:py-4 shadow-2xs flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4"><span class="font-display font-extrabold text-2xl sm:text-3xl text-[#087D58]">24h</span><span class="text-xs sm:text-sm font-semibold text-[#123C32] leading-snug">Official Invoice / Receipt Delivery</span></div>
    </div>

    <div class="mt-8 rounded-2xl bg-white/95 border border-[#C6A052]/40 p-5 sm:p-6 shadow-sm">
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div class="space-y-0.5">
          <span class="text-[11px] font-bold uppercase tracking-[0.18em] text-[#087D58]">Quick Visitor Guide</span>
          <h2 class="font-display font-bold text-base sm:text-lg text-[#123C32]">How to Navigate &amp; Engage With the Foundation</h2>
        </div>
        <ol class="grid sm:grid-cols-3 gap-3 flex-1 max-w-3xl text-xs">
          <li><a href="#core-objectives" class="flex items-start gap-2.5 p-3 rounded-xl bg-[#F8F7F2] hover:bg-[#EAF0E9] border border-[#123C32]/10 transition-colors"><span class="w-6 h-6 rounded-full bg-[#123C32] text-[#E9D8AE] font-mono font-bold flex items-center justify-center shrink-0">1</span><span><strong class="block text-[#123C32]">Explore 7 Pillars</strong><span class="text-[#252B29]/75">See what we work for below</span></span></a></li>
          <li><a href="/charity-services" class="flex items-start gap-2.5 p-3 rounded-xl bg-[#F8F7F2] hover:bg-[#EAF0E9] border border-[#123C32]/10 transition-colors"><span class="w-6 h-6 rounded-full bg-[#123C32] text-[#E9D8AE] font-mono font-bold flex items-center justify-center shrink-0">2</span><span><strong class="block text-[#123C32]">Browse ${totalCats} Categories</strong><span class="text-[#252B29]/75">Search all ${totalSubs} initiatives</span></span></a></li>
          <li><a href="/funds-and-donations" class="flex items-start gap-2.5 p-3 rounded-xl bg-[#F8F7F2] hover:bg-[#EAF0E9] border border-[#123C32]/10 transition-colors"><span class="w-6 h-6 rounded-full bg-[#087D58] text-white font-mono font-bold flex items-center justify-center shrink-0">3</span><span><strong class="block text-[#123C32]">Donate With Confidence</strong><span class="text-[#252B29]/75">Razorpay + 24h official invoice</span></span></a></li>
        </ol>
      </div>
    </div>
  </div>
</section>

<section class="py-16 sm:py-24 bg-[#F8F7F2] border-b border-[#123C32]/10">
  <div class="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
    ${headingBox({ eyebrow: "Institutional Introduction", title: "A Commitment to People, Progress and Social Responsibility", accent: "emerald" })}
    <div class="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
      <div data-reveal class="lg:col-span-7 space-y-5">
        <p class="font-editorial italic text-2xl sm:text-3xl text-[#123C32] border-l-2 border-[#C6A052] pl-5 leading-snug">Uniting education, civic empowerment, ecological stewardship, community welfare, heritage preservation, and sports development under one non-profit mandate.</p>
        <div class="space-y-4 text-[#252B29]/90 text-base sm:text-[17px] leading-relaxed">
          <p><span class="font-brand text-[0.82em] text-[#123C32]">SCAVEX UPLIFT INDIA FOUNDATION</span> is established with a broad vision of supporting social development and public welfare through education, awareness, community participation, environmental sustainability and cultural preservation.</p>
          <p>The foundation's objectives bring together multiple areas of public interest, including educational development, employability, entrepreneurship, agriculture, environmental conservation, healthcare awareness, women's welfare, sports development, civic empowerment and traditional knowledge.</p>
        </div>
        <div class="flex flex-wrap gap-4 pt-2">
          <a href="/about" class="inline-flex items-center gap-2.5 min-h-[48px] px-6 py-3 rounded-xl bg-[#123C32] text-white font-semibold text-sm hover:bg-[#087D58] shadow-sm">Explore Institutional Profile &rarr;</a>
          <a href="/charity-services" class="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-white border border-[#123C32]/20 text-[#123C32] font-semibold text-sm hover:bg-[#EAF0E9]">Search ${totalSubs} Objectives</a>
        </div>
      </div>
      <div data-reveal class="lg:col-span-5">
        <figure class="rounded-3xl overflow-hidden bg-white p-2.5 border border-[#123C32]/12 shadow-lg">
          <div class="relative rounded-2xl overflow-hidden h-[280px] sm:h-[380px]"><img src="${REPRESENTATIVE_IMAGES.aboutVision.src}" alt="${esc(REPRESENTATIVE_IMAGES.aboutVision.alt)}" loading="lazy" class="w-full h-full object-cover" /></div>
          <figcaption class="px-3 pt-3 pb-1 text-xs text-[#252B29]/70">${esc(REPRESENTATIVE_IMAGES.aboutVision.caption)}</figcaption>
        </figure>
      </div>
    </div>
  </div>
</section>

<section id="core-objectives" class="py-16 sm:py-24 bg-white light-institutional-grid scroll-mt-24">
  <div class="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
    ${headingBox({ eyebrow: "Our Core Objectives", title: "A Broad Vision for a Better Society", description: "Inspect each of our seven institutional objective pillars interactively alongside real visual context and direct action paths.", accent: "gold" })}
    ${synergyWheelHtml()}
  </div>
</section>

<section class="py-16 sm:py-24 bg-[#F8F7F2] border-y border-[#123C32]/10">
  <div class="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
    ${headingBox({ eyebrow: "Official Charter Objects & Activities", title: "Structured Activities Across Clauses 01–04", description: "All four official foundation charter clauses arranged into scannable modules with step-by-step navigation.", align: "center", accent: "forest" })}
    ${charterMatrixHtml()}
  </div>
</section>

<section class="py-16 sm:py-24 bg-white border-b border-[#123C32]/10">
  <div class="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-5">
      <div class="flex-1">${headingBox({ eyebrow: "Thematic Visual Highlights", title: "Working Across Multiple Areas of Social Development", accent: "emerald" })}</div>
      <a href="/gallery" class="w-full md:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-[#F8F7F2] border border-[#123C32]/15 text-xs font-bold uppercase tracking-wider text-[#123C32] hover:bg-[#EAF0E9] shrink-0 shadow-2xs">Open Masonry Gallery &nearr;</a>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
      ${CHARITABLE_FOCUS_AREAS.slice(0, 2)
        .map(
          (area, aIdx) => `
          <a href="${area.href}" class="md:col-span-2 lg:col-span-6 group rounded-3xl overflow-hidden bg-white border border-[#123C32]/14 shadow-sm hover:shadow-lg transition-all flex flex-col sm:grid sm:grid-cols-12">
            <div class="relative h-48 sm:h-full sm:min-h-[230px] sm:col-span-5 overflow-hidden bg-[#EAF0E9]">
              <img src="${area.image.src}" alt="${esc(area.image.alt)}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-[#087D58] text-[10px] font-bold uppercase tracking-wider border border-[#087D58]/25 shadow-2xs sm:hidden">Featured 0${aIdx + 1}</span>
            </div>
            <div class="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-4 border-t sm:border-t-0 sm:border-l border-[#123C32]/10">
              <div class="space-y-2.5">
                <span class="hidden sm:inline-block px-3 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-[10px] font-bold uppercase tracking-wider border border-[#087D58]/20">Featured Theme</span>
                <h3 class="font-display font-bold text-lg sm:text-xl text-[#123C32] group-hover:text-[#087D58] leading-snug">${esc(area.title)}</h3>
                <p class="text-sm text-[#252B29]/80 leading-relaxed">${esc(area.note)}</p>
              </div>
              <div class="pt-3 border-t border-[#123C32]/10 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#087D58]">
                <span>Explore Initiatives</span>
                <span aria-hidden="true">&rarr;</span>
              </div>
            </div>
          </a>`
        )
        .join("")}
      ${CHARITABLE_FOCUS_AREAS.slice(2)
        .map(
          (area, aIdx) => `
          <a href="${area.href}" class="md:col-span-1 lg:col-span-4 group rounded-3xl p-5 sm:p-6 bg-[#F8F7F2]/65 hover:bg-white border border-[#123C32]/14 border-t-4 border-t-[#087D58] shadow-2xs hover:border-[#C6A052] hover:shadow-md transition-all flex flex-col justify-between gap-4">
            <div class="space-y-3.5">
              <div class="flex items-center gap-4">
                <div class="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl overflow-hidden bg-[#EAF0E9] border border-[#123C32]/10 shrink-0">
                  <img src="${area.image.src}" alt="${esc(area.image.alt)}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div class="min-w-0 flex-1 space-y-1">
                  <span class="inline-block px-2.5 py-0.5 rounded-full bg-white border border-[#C6A052]/40 font-mono text-[10px] font-bold text-[#8B6821]">AREA 0${aIdx + 3}</span>
                  <h3 class="font-display font-bold text-base sm:text-lg text-[#123C32] group-hover:text-[#087D58] leading-snug">${esc(area.title)}</h3>
                </div>
              </div>
              <p class="text-xs sm:text-sm text-[#252B29]/80 leading-relaxed">${esc(area.note)}</p>
            </div>
            <div class="pt-3 border-t border-[#123C32]/10 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#087D58]">
              <span>Explore Focus Area</span>
              <span aria-hidden="true">&rarr;</span>
            </div>
          </a>`
        )
        .join("")}
    </div>
  </div>
</section>

<section id="all-87-objectives" class="py-16 sm:py-24 bg-[#F8F7F2] border-b border-[#123C32]/10 scroll-mt-24">
  <div class="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
    ${headingBox({ eyebrow: `Complete Directory • ${totalSubs} Initiatives`, title: `All ${totalSubs} Foundation Objectives Highlighted`, description: `Every single charitable initiative defined across our ${totalCats} service categories presented in individually numbered, high-contrast cards for effortless mobile & desktop browsing.`, accent: "gold" })}
    ${all87ObjectivesSectionHtml()}
  </div>
</section>

<section class="py-16 sm:py-24 light-sage-wash border-b border-[#123C32]/10">
  <div class="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
    ${headingBox({ eyebrow: "Data & Scope Visualization", title: "Directory Scope Across 11 Service Categories", description: "Compare how our stated focus initiatives distribute across categories using Bar, Ring, or Table views.", accent: "emerald" })}
    ${mandateScopeChartHtml()}
  </div>
</section>

<section class="py-16 sm:py-24 bg-[#F8F7F2] border-b border-[#123C32]/10">
  <div class="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-12">
    ${headingBox({ eyebrow: "Support Our Mission", title: "Pay With Confidence via Verified Razorpay", description: "Every voluntary contribution is processed directly through Razorpay's encrypted gateway (@scavexupliftindiafoundation), and you will receive your official receipt / invoice within 24 hours.", align: "center", accent: "gold" })}
    <div class="grid lg:grid-cols-12 gap-8 items-stretch">
      <div class="lg:col-span-7 rounded-3xl bg-white border border-[#C6A052]/45 shadow-[0_18px_50px_rgba(18,60,50,0.08)] p-6 sm:p-9 flex flex-col justify-between space-y-6 relative overflow-hidden">
        <div aria-hidden="true" class="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#087D58] via-[#C6A052] to-[#123C32]"></div>
        <div class="space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="px-3.5 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-xs font-bold uppercase tracking-wider">Direct Verified Razorpay Link</span>
            <span class="text-xs font-semibold text-[#123C32]/75">UPI &bull; Cards &bull; NetBanking</span>
          </div>
          <h3 class="font-display font-bold text-2xl sm:text-3xl text-[#123C32]">Empower Our Charitable Mission Today</h3>
          <p class="text-sm sm:text-base text-[#252B29]/85 leading-relaxed">Support education, skill development, sustainability, agriculture, healthcare awareness, women's welfare, cultural preservation, and sports development. Contribute any voluntary amount safely without worry.</p>
          <div class="rounded-2xl bg-[#EAF0E9]/85 border border-[#087D58]/25 p-4 sm:p-5 flex items-start gap-3">
            <span class="w-7 h-7 rounded-full bg-[#123C32] text-[#E9D8AE] font-bold text-sm flex items-center justify-center shrink-0" aria-hidden="true">&#10003;</span>
            <p class="text-sm text-[#123C32] leading-relaxed"><strong>Pay With Confidence:</strong> Transactions run on Razorpay's official SSL-encrypted checkout (<span class="font-mono text-xs">@scavexupliftindiafoundation</span>), and you will receive your official donation receipt / invoice within <strong>24 hours</strong>.</p>
          </div>
        </div>
        <div class="pt-4 border-t border-[#123C32]/10 flex flex-col sm:flex-row sm:items-center gap-3.5">
          <a href="${RAZORPAY_ME_URL}" target="_blank" rel="noopener noreferrer" class="flex-1 inline-flex items-center justify-center gap-2.5 min-h-[54px] px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-md hover:opacity-95 text-center">CLICK HERE TO DONATE US &rarr;</a>
          <a href="/funds-and-donations" class="inline-flex items-center justify-center min-h-[54px] px-6 py-3.5 rounded-xl bg-white border-2 border-[#C6A052] text-[#123C32] font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#FAF6EC] text-center">View Focus Areas</a>
        </div>
      </div>
      <div class="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#F8F7F2] via-white to-[#FAF6EC] border border-[#123C32]/12 p-6 sm:p-8 flex flex-col justify-between space-y-6">
        <div class="space-y-4">
          <span class="inline-block px-3 py-1 rounded-full bg-white border border-[#C6A052]/40 text-[#8B6821] text-[11px] font-bold uppercase tracking-wider">Why Donors Trust This Process</span>
          <h4 class="font-display font-bold text-xl text-[#123C32]">Simple, Secure &amp; Accountable</h4>
          <ul class="space-y-3 text-xs sm:text-sm text-[#252B29]/85">
            <li class="p-3.5 rounded-xl bg-white border border-[#123C32]/10"><strong class="text-[#123C32] block">1. Direct Official Gateway</strong><span>Payments go straight to <span class="font-mono text-[#087D58]">razorpay.me/@scavexupliftindiafoundation</span>.</span></li>
            <li class="p-3.5 rounded-xl bg-white border border-[#123C32]/10"><strong class="text-[#123C32] block">2. Instant Razorpay Confirmation</strong><span>Razorpay sends an immediate payment acknowledgement upon completion.</span></li>
            <li class="p-3.5 rounded-xl bg-white border border-[#123C32]/10"><strong class="text-[#123C32] block">3. Official Invoice Within 24 Hours</strong><span>Our foundation desk issues your official donation receipt / invoice within 24 hours.</span></li>
            <li class="p-3.5 rounded-xl bg-white border border-[#123C32]/10"><strong class="text-[#123C32] block">4. Dedicated Support Desk</strong><span>Reach us anytime via <a href="/contact-us" class="underline font-semibold text-[#087D58]">Contact Us</a> for any contribution query.</span></li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="udumalpet-outreach" class="py-16 sm:py-24 bg-[#F8F7F2] border-b border-[#123C32]/10 scroll-mt-24">
  <div class="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-12">
    ${headingBox({
      eyebrow: "Udumalpet • Tirupur • Coimbatore • Tamil Nadu",
      title: "Enterprise Mentoring, Welfare Outreach & Scheme Paperwork Desk",
      description: "Operating Monday to Friday (08:00 AM – 05:00 PM IST) from Erippalayam, Udumalpet 642126, Scavex Foundation (Uplift India) equips founders, MSMEs, SHGs, farmers, women, youth, and families with practical guidance — strictly as a private, non-government community unit.",
      accent: "emerald",
    })}
    <div class="grid lg:grid-cols-3 gap-6 sm:gap-8">
      <article class="rounded-3xl bg-white border border-[#123C32]/14 p-6 sm:p-8 space-y-4 shadow-sm">
        <span class="inline-block px-3 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-xs font-bold uppercase tracking-wider">01 • Enterprise Training</span>
        <h3 class="font-display font-bold text-xl text-[#123C32]">Local Enterprise, MSME, SHG &amp; FPO Mentoring</h3>
        <p class="text-sm text-[#252B29]/85 leading-relaxed">Practical coaching for first-time founders, artisans, weavers, dairy and millet units, coconut FPOs, and home micro-enterprises across Udumalpet, Pollachi, Tirupur, Coimbatore, Dharapuram, and Palani. Sessions cover business idea validation, bookkeeping ledgers, cashflow, pricing, packaging, Udyam, FSSAI, GST basics, GeM, and ONDC readiness, plus DPR and CMA orientation.</p>
      </article>
      <article class="rounded-3xl bg-white border border-[#123C32]/14 p-6 sm:p-8 space-y-4 shadow-sm">
        <span class="inline-block px-3 py-1 rounded-full bg-[#FAF6EC] border border-[#C6A052]/40 text-[#8B6821] text-xs font-bold uppercase tracking-wider">02 • Welfare &amp; Skills Drives</span>
        <h3 class="font-display font-bold text-xl text-[#123C32]">Community Welfare, Health, Skills &amp; Ecology</h3>
        <p class="text-sm text-[#252B29]/85 leading-relaxed">Grassroots outreach covering youth spoken English, computer and AI literacy workshops, school notebook and cycle support, preventive eye/dental/anemia/BP screening camps, morning yoga circles, village cricket coaching, Silambam heritage drives, native sapling planting, tank desilting, rainwater recharge, and waste-sorting awareness.</p>
      </article>
      <article class="rounded-3xl bg-white border border-[#123C32]/14 p-6 sm:p-8 space-y-4 shadow-sm">
        <span class="inline-block px-3 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-xs font-bold uppercase tracking-wider">03 • Paperwork Checklists</span>
        <h3 class="font-display font-bold text-xl text-[#123C32]">State &amp; Central Scheme Paperwork Guidance</h3>
        <p class="text-sm text-[#252B29]/85 leading-relaxed">Zero-fee eligibility screening and plain-language document checklists (Aadhaar, PAN, ration smartcard, income/community/nativity certificates, patta/chitta, NPCI/DBT linking, e-Sevai preparation) for PMEGP, NEEDS, UYEGP, Mudra, PM-KISAN, e-Shram, Ayushman/CMCHIS, Pudhumai Penn, UDID, and senior/widow pensions — alongside 1930 cyber-fraud safety literacy.</p>
      </article>
    </div>

    <div class="grid lg:grid-cols-12 gap-6 items-stretch">
      <div class="lg:col-span-7 rounded-3xl bg-white border border-[#123C32]/14 p-6 sm:p-8 space-y-4 shadow-sm">
        <h3 class="font-display font-bold text-xl text-[#123C32] border-l-4 border-[#087D58] pl-3">Kongu Belt &amp; Tamil Nadu Regional Coverage</h3>
        <p class="text-sm text-[#252B29]/85 leading-relaxed">Headquartered at <strong>1/272 B, Vijaya Nagar, Erippalayam, Udumalpet 642126</strong> (Tirupur District), our community workshops and scheme-literacy camps reach Madathukulam, Gudimangalam, Kaniyur, Komaralingam, Dhali, Bodipatti, Poolankinar, Pollachi, Anamalai, Valparai, Coimbatore, Sulur, Palladam, Avinashi, Kangeyam, Dharapuram, Palani, Erode, Karur, Salem, Dindigul, Madurai, Trichy, and Chennai.</p>
        <div class="flex flex-wrap gap-2 pt-1 text-xs font-semibold text-[#123C32]">
          <span class="px-3 py-1.5 rounded-lg bg-[#EAF0E9] border border-[#087D58]/20">Udumalpet • 642126</span>
          <span class="px-3 py-1.5 rounded-lg bg-[#EAF0E9] border border-[#087D58]/20">Tirupur District</span>
          <span class="px-3 py-1.5 rounded-lg bg-[#EAF0E9] border border-[#087D58]/20">Coimbatore &amp; Pollachi</span>
          <span class="px-3 py-1.5 rounded-lg bg-[#EAF0E9] border border-[#087D58]/20">Dharapuram &amp; Palani</span>
          <span class="px-3 py-1.5 rounded-lg bg-[#FAF6EC] border border-[#C6A052]/40">Mon–Fri • 08:00–17:00 IST</span>
        </div>
      </div>
      <div class="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#FAF6EC] via-white to-[#EAF0E9]/70 border border-[#C6A052]/45 p-6 sm:p-8 space-y-3 shadow-sm">
        <span class="inline-block px-3 py-1 rounded-full bg-white border border-[#C6A052]/40 text-[#8B6821] text-xs font-bold uppercase tracking-wider">Private Community Unit Disclosure</span>
        <h3 class="font-display font-bold text-xl text-[#123C32]">Independent Non-Government Status</h3>
        <p class="text-sm text-[#252B29]/85 leading-relaxed"><strong>Scavex Uplift India Foundation (Uplift India)</strong> is a private non-profit unit founded by <a href="https://www.senthilbalajip.com/" target="_blank" rel="noopener noreferrer" class="underline font-semibold text-[#087D58]">P. Senthilbalaji</a> — <strong>never a state or central government body</strong>. We do not approve or guarantee grants, subsidies, or loans. Paid commercial services on <a href="https://www.scavex.in/" target="_blank" rel="noopener noreferrer" class="underline font-semibold text-[#087D58]">Scavex</a> and <a href="https://www.josiyar.in/" target="_blank" rel="noopener noreferrer" class="underline font-semibold text-[#087D58]">Josiyar.in</a> are strictly separate from our community outreach.</p>
      </div>
    </div>
  </div>
</section>

<section class="py-16 sm:py-24 bg-white">
  <div class="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-14">
    ${headingBox({ eyebrow: "Governance & Stewardship", title: "A Mission Focused on Social Benefit", description: "Scavex Uplift India Foundation is intended to carry out its activities in a non-profit and charitable manner, applying income strictly towards its stated organisational objectives in accordance with applicable laws.", accent: "emerald" })}
    <div class="max-w-4xl mx-auto space-y-6">
      <div class="text-center space-y-2"><span class="text-xs font-bold uppercase tracking-[0.2em] text-[#087D58]">Donor, Scheme &amp; Governance Clarity</span><h2 class="font-display font-bold text-2xl sm:text-3xl text-[#123C32]">Frequently Asked Questions</h2></div>
      <div class="institutional-accordion space-y-3">
        <details open><summary>Is Uplift India (Scavex Foundation) a government or state body?</summary><div class="px-6 pb-5 text-sm text-[#252B29]/85 leading-relaxed">No. Scavex Uplift India Foundation (Uplift India / Scavex Foundation) is an independent, private non-profit community unit based in Erippalayam, Udumalpet (642126) — never a state or central government body. Community outreach here is kept strictly separate from paid commercial units on <a href="https://www.scavex.in/" target="_blank" rel="noopener noreferrer" class="underline text-[#087D58]">Scavex</a> and <a href="https://www.josiyar.in/" target="_blank" rel="noopener noreferrer" class="underline text-[#087D58]">Josiyar.in</a>.</div></details>
        <details><summary>Does Scavex Foundation guarantee grant, loan, or welfare scheme approval?</summary><div class="px-6 pb-5 text-sm text-[#252B29]/85 leading-relaxed">No. We provide honest public scheme awareness, eligibility checklists, and document preparation guidance without guaranteeing approvals, subsidies, or loans. Final decisions rest solely with the respective official government portals or banks.</div></details>
        <details><summary>How can residents in Udumalpet, Tirupur, or Coimbatore join mentoring or scheme-checklist sessions?</summary><div class="px-6 pb-5 text-sm text-[#252B29]/85 leading-relaxed">Residents can visit our Udumalpet community desk (1/272 B, Vijaya Nagar, Erippalayam, Udumalpet, Tirupur, Tamil Nadu 642126) during weekday hours (Monday to Friday, 08:00 AM – 05:00 PM IST), or register online via <a href="/join-with-us" class="underline text-[#087D58]">Join With Us</a> and <a href="/contact-us" class="underline text-[#087D58]">Contact Us</a>.</div></details>
        <details><summary>Is contributing through the Razorpay link safe, and when do I receive my receipt?</summary><div class="px-6 pb-5 text-sm text-[#252B29]/85 leading-relaxed">Yes. Clicking Donate opens Razorpay's official SSL-encrypted checkout page (<code>https://razorpay.me/@scavexupliftindiafoundation</code>). Our foundation issues your official <strong>Donation Receipt / Invoice within 24 hours</strong>.</div></details>
      </div>
    </div>
    <div class="rounded-3xl bg-gradient-to-br from-[#F8F7F2] via-white to-[#FAF6EC] border-2 border-[#C6A052]/40 p-8 sm:p-12 lg:p-14 text-center space-y-6 shadow-[0_20px_50px_rgba(18,60,50,0.06)]">
      <h2 class="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#123C32]">Be a Part of Meaningful Change</h2>
      <p class="text-base sm:text-lg text-[#252B29]/80 max-w-2xl mx-auto">Every contribution, partnership and act of participation can support education, community development, sustainability and public welfare.</p>
      <div class="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
        <a href="/funds-and-donations" class="w-full sm:w-auto inline-flex items-center justify-center min-h-[52px] px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-sm uppercase tracking-wider shadow-md">MAKE A DONATION &rarr;</a>
        <a href="/join-with-us" class="w-full sm:w-auto inline-flex items-center justify-center min-h-[52px] px-8 py-3.5 rounded-xl bg-white border-2 border-[#123C32]/25 text-[#123C32] font-bold text-sm uppercase tracking-wider hover:bg-[#EAF0E9]">JOIN WITH US &nearr;</a>
      </div>
    </div>
  </div>
</section>`;

writePageFiles("index", wrapPage({
    title: "Home",
    description: "Uplift India by Scavex Foundation in Udumalpet: private community unit for enterprise mentoring, welfare outreach, and state/central scheme paperwork.",
    pathUrl: "/",
    activeNav: "/",
    bodyHtml: homeBody,
    scripts: ["/js/home-charts.js"],
    ogImage: REPRESENTATIVE_IMAGES.heroCommunity,
    includeFocusList: true,
    keywords: [
      "Uplift India",
      "Scavex Foundation",
      "Udumalpet enterprise mentoring",
      "Tirupur welfare outreach",
      "Coimbatore NGO",
      "state and central scheme paperwork help",
      "private community unit",
    ],
    faqs: [
      {
        q: "Is Uplift India (Scavex Foundation) a government or state body?",
        a: "No. Scavex Uplift India Foundation (Uplift India / Scavex Foundation) is a private, independent non-profit community unit based in Erippalayam, Udumalpet (642126) — never a state or central government body. Its outreach is separate from paid commercial services on Scavex (https://www.scavex.in/) and Josiyar.in (https://www.josiyar.in/).",
      },
      {
        q: "Does Scavex Foundation guarantee grant or subsidy approval?",
        a: "No. Uplift India provides awareness, eligibility screening, and scheme-checklist paperwork guidance without guaranteeing approval of any grant, loan, or government scheme.",
      },
      {
        q: "How can local residents in Udumalpet, Tirupur, and Coimbatore join mentoring or scheme-checklist sessions?",
        a: "Residents can visit our Udumalpet community desk at 1/272 B, Vijaya Nagar, Erippalayam, Udumalpet, Tamil Nadu 642126 during weekday hours (Monday–Friday, 08:00–17:00 IST) or register online via Join With Us or Contact Us.",
      },
      {
        q: "How can I donate to Scavex Uplift India Foundation?",
        a: "You can donate securely online through the Funds and Donations page via Razorpay (razorpay.me/@scavexupliftindiafoundation). Official donation invoices and receipts are issued within 24 hours.",
      },
    ],
  })
);

// 2. ABOUT (public/about.html)
const pillarAccordionsHtml = ABOUT_PILLARS.map((pillar, idx) => {
  const vm = PILLAR_VISUAL_MAP[pillar.number];
  const initiatives = CHARITY_CATEGORIES.filter((c) => vm.ids.includes(c.id)).flatMap((c) => c.subcategories);
  const pct = Math.round((initiatives.length / totalSubs) * 100);

  return `
  <details id="pillar-${pillar.number}" ${idx === 0 ? "open" : ""} class="group rounded-3xl bg-white border border-[#123C32]/15 shadow-sm open:shadow-[0_16px_48px_rgba(18,60,50,0.06)] overflow-hidden scroll-mt-28">
    <summary class="list-none cursor-pointer px-6 py-5 sm:px-8 bg-[#F8F7F2] hover:bg-[#EAF0E9]/65 border-b border-[#123C32]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors">
      <span class="flex items-center gap-4 min-w-0">
        <span class="font-mono text-xs font-bold px-3 py-1 rounded-full bg-[#123C32] text-[#E9D8AE] shrink-0">PILLAR ${pillar.number}</span>
        <span class="font-display font-bold text-lg sm:text-2xl text-[#123C32]">${esc(pillar.title)}</span>
      </span>
      <span class="flex items-center gap-3 shrink-0 self-start sm:self-center">
        <span class="px-3 py-1 rounded-full bg-white border border-[#123C32]/12 text-xs font-semibold text-[#087D58]">${initiatives.length} Focus Areas • ${pct}%</span>
        <span class="px-3 py-1 rounded-lg bg-white border border-[#C6A052]/40 text-[11px] font-bold uppercase tracking-wider text-[#8B6821]">Details &#9662;</span>
      </span>
    </summary>
    <div class="p-6 sm:p-8 grid lg:grid-cols-12 gap-8 items-start bg-white">
      <div class="lg:col-span-4 space-y-4">
        <figure class="rounded-2xl overflow-hidden bg-[#F8F7F2] p-2 border border-[#123C32]/12">
          <div class="relative h-52 rounded-xl overflow-hidden"><img src="${vm.img.src}" alt="${esc(vm.img.alt)}" loading="lazy" class="w-full h-full object-cover" /></div>
          <figcaption class="px-2 pt-2 text-[11px] text-[#252B29]/70">${esc(vm.img.caption)}</figcaption>
        </figure>
        <div class="rounded-xl bg-[#F8F7F2] border border-[#123C32]/10 p-4 space-y-2">
          <div class="flex justify-between text-xs font-bold text-[#123C32]"><span>Charter Scope Share</span><span class="font-mono text-[#087D58]">${initiatives.length} / ${totalSubs}</span></div>
          <div class="h-2 w-full rounded-full bg-white border border-[#123C32]/10 overflow-hidden"><div style="width:${Math.max(pct, 8)}%" class="h-full rounded-full bg-gradient-to-r from-[#123C32] via-[#087D58] to-[#C6A052]"></div></div>
        </div>
      </div>
      <div class="lg:col-span-8 space-y-5">
        <p class="font-editorial italic text-xl text-[#123C32] border-l-2 border-[#C6A052] pl-4 leading-snug">${esc(pillar.summary)}</p>
        <div class="grid sm:grid-cols-2 gap-3">
          ${pillar.objectives
            .map(
              (o, oIdx) =>
                `<div class="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#123C32]/10 flex items-start gap-3"><span class="w-7 h-7 rounded-lg bg-white border border-[#C6A052]/50 font-mono text-xs font-bold text-[#123C32] flex items-center justify-center shrink-0">0${oIdx + 1}</span><p class="text-xs sm:text-sm text-[#252B29]/90 leading-relaxed">${esc(o)}</p></div>`
            )
            .join("")}
        </div>
        <div class="flex flex-wrap gap-1.5">${initiatives.map((i) => `<span class="px-2.5 py-1 rounded-md bg-[#EAF0E9]/70 border border-[#087D58]/20 text-[11px] font-medium text-[#123C32]">${esc(i)}</span>`).join("")}</div>
        ${
          pillar.number === "07"
            ? `<div class="p-3.5 rounded-xl bg-[#FAF6EC] border border-[#C6A052]/50 text-xs text-[#252B29]/85"><strong>Institutional Compliance Note:</strong> References to TNCA, BCCI, and ICC reflect stated objectives for future lawful collaboration, subject to applicable laws and formal approvals, without implying existing affiliation.</div>`
            : ""
        }
        <div class="flex flex-wrap gap-3 pt-1">
          <a href="/funds-and-donations?purpose=${encodeURIComponent(vm.purpose)}#donation-form" class="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white text-xs font-bold uppercase tracking-wider">Support Pillar ${pillar.number}</a>
          <a href="${vm.anchor}" class="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-xl bg-white border border-[#123C32]/20 text-[#123C32] text-xs font-bold uppercase tracking-wider hover:bg-[#EAF0E9]">Explore Services &rarr;</a>
        </div>
      </div>
    </div>
  </details>`;
}).join("");

const aboutBody = `
<section class="relative pt-32 pb-16 lg:pt-40 lg:pb-20 light-mesh-hero border-b border-[#123C32]/10 overflow-hidden">
  <div aria-hidden="true" class="absolute inset-0 light-institutional-grid opacity-70 pointer-events-none"></div>
  <div class="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
    ${breadcrumbsHtml([{ label: "Home", href: "/" }, { label: "About", href: "/about" }])}
    <div class="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      <div class="lg:col-span-7 space-y-6">
        ${headingBox({ eyebrow: "Institutional Profile", title: "About Scavex Uplift India Foundation", tag: "h1", accent: "emerald" })}
        <div class="inline-flex flex-wrap items-center gap-3 px-4 py-2.5 rounded-xl bg-white border border-[#C6A052]/40 shadow-2xs">
          <span class="font-brand text-[10px] sm:text-xs text-[#123C32]">SCAVEX UPLIFT INDIA FOUNDATION</span>
          <span class="text-[#C6A052]" aria-hidden="true">&bull;</span>
          <span class="font-editorial italic text-base text-[#087D58]">${esc(SITE_META.tagline)}</span>
        </div>
        <div class="rounded-2xl bg-white/95 border border-[#123C32]/12 p-6 sm:p-8 shadow-sm space-y-4 text-base sm:text-lg text-[#252B29]/85 leading-relaxed">
          <p><span class="font-brand text-[0.82em] text-[#123C32]">SCAVEX UPLIFT INDIA FOUNDATION</span> (<strong>Uplift India</strong> / <strong>Scavex Foundation</strong>) is a private, non-government community unit founded by <a href="https://www.senthilbalajip.com/" target="_blank" rel="noopener noreferrer" class="underline font-semibold text-[#087D58]">P. Senthilbalaji</a>, operating from <strong>1/272 B, Vijaya Nagar, Erippalayam, Udumalpet, Tirupur, Tamil Nadu 642126</strong> (Monday–Friday, 08:00 AM – 05:00 PM IST).</p>
          <p>Serving Udumalpet, Tirupur, Coimbatore, Pollachi, and Tamil Nadu, the foundation advances local enterprise mentoring, welfare outreach, and state/central scheme paperwork checklists while staying strictly separate from paid commercial units on <a href="https://www.scavex.in/" target="_blank" rel="noopener noreferrer" class="underline font-semibold text-[#087D58]">Scavex</a> and <a href="https://www.josiyar.in/" target="_blank" rel="noopener noreferrer" class="underline font-semibold text-[#087D58]">Josiyar.in</a>.</p>
        </div>
      </div>
      <div class="lg:col-span-5 space-y-5">
        <figure class="rounded-3xl overflow-hidden bg-white p-2.5 border border-[#123C32]/12 shadow-lg">
          <div class="relative rounded-2xl overflow-hidden h-[240px] sm:h-[310px]"><img src="${REPRESENTATIVE_IMAGES.aboutVision.src}" alt="${esc(REPRESENTATIVE_IMAGES.aboutVision.alt)}" fetchpriority="high" class="w-full h-full object-cover" /></div>
          <figcaption class="px-3 pt-2.5 pb-1 text-[11px] text-[#252B29]/70">${esc(REPRESENTATIVE_IMAGES.aboutVision.caption)}</figcaption>
        </figure>
        <div class="grid grid-cols-2 gap-3.5">
          <div class="rounded-2xl bg-white border border-[#123C32]/12 p-4 shadow-2xs"><span class="font-display font-extrabold text-2xl text-[#087D58]">07</span><p class="text-xs font-semibold text-[#123C32] mt-0.5">Institutional Pillars</p></div>
          <div class="rounded-2xl bg-white border border-[#123C32]/12 p-4 shadow-2xs"><span class="font-display font-extrabold text-2xl text-[#087D58]">${totalCats}</span><p class="text-xs font-semibold text-[#123C32] mt-0.5">Service Categories</p></div>
          <div class="rounded-2xl bg-white border border-[#123C32]/12 p-4 shadow-2xs"><span class="font-display font-extrabold text-2xl text-[#087D58]">${totalSubs}</span><p class="text-xs font-semibold text-[#123C32] mt-0.5">Focus Initiatives</p></div>
          <div class="rounded-2xl bg-white border border-[#123C32]/12 p-4 shadow-2xs"><span class="font-display font-extrabold text-2xl text-[#8B6821]">100%</span><p class="text-xs font-semibold text-[#123C32] mt-0.5">Non-Profit Mandate</p></div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="py-16 sm:py-24 bg-[#F8F7F2] border-b border-[#123C32]/10">
  <div class="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8 lg:gap-12">
    <div class="rounded-3xl bg-white p-8 sm:p-10 border border-[#123C32]/12 shadow-sm space-y-5 relative overflow-hidden">
      <div aria-hidden="true" class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#087D58] to-[#C6A052]"></div>
      <span class="inline-block px-3.5 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-xs font-bold uppercase tracking-wider">Our Vision</span>
      <h2 class="font-display font-bold text-2xl sm:text-3xl text-[#123C32]">A More Educated, Empowered and Sustainable Society</h2>
      <p class="text-base sm:text-[17px] text-[#252B29]/85 leading-relaxed">To encourage a society in which individuals and communities have access to educational opportunities, awareness, knowledge, sustainable development initiatives and meaningful participation in social progress.</p>
    </div>
    <div class="rounded-3xl bg-gradient-to-br from-white via-[#FAF6EC] to-[#EAF0E9]/60 p-8 sm:p-10 border border-[#C6A052]/40 shadow-sm space-y-5 relative overflow-hidden">
      <div aria-hidden="true" class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C6A052] to-[#123C32]"></div>
      <span class="inline-block px-3.5 py-1 rounded-full bg-white border border-[#C6A052]/40 text-[#8B6821] text-xs font-bold uppercase tracking-wider">Our Mission</span>
      <h2 class="font-display font-bold text-2xl sm:text-3xl text-[#123C32]">Supporting Development Through Awareness and Participation</h2>
      <p class="text-base sm:text-[17px] text-[#252B29]/85 leading-relaxed">To promote education, environmental conservation, agricultural development, social welfare, women's empowerment, public health awareness, cultural preservation and sports development through charitable and non-profit activities.</p>
    </div>
  </div>
</section>

<section class="py-16 sm:py-24 bg-white light-institutional-grid">
  <div class="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-12">
    ${headingBox({ eyebrow: "Seven Institutional Pillars", title: "Our Organisational Objectives", description: "Compare our seven pillars interactively in the explorer below, or expand any detailed pillar dossier underneath.", accent: "gold" })}
    ${synergyWheelHtml()}

    <div class="space-y-6 pt-4">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 class="font-display font-bold text-2xl text-[#123C32]">Complete Pillar Dossiers (Click Any Pillar Header to Expand)</h3>
          <p class="text-xs sm:text-sm text-[#252B29]/75">Each dossier lists stated objectives, charter share, and mapped Charity Service categories.</p>
        </div>
        <div class="flex items-center gap-2.5 shrink-0">
          <button type="button" id="pillars-expand-all" class="min-h-[40px] px-4 py-1.5 rounded-lg bg-[#123C32] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#087D58]">Expand All 7 Pillars</button>
          <button type="button" id="pillars-collapse-all" class="min-h-[40px] px-4 py-1.5 rounded-lg bg-[#F8F7F2] border border-[#123C32]/15 text-[#123C32] text-xs font-bold uppercase tracking-wider hover:bg-[#EAF0E9]">Collapse Others</button>
        </div>
      </div>
      <div id="pillars-accordion-list" class="space-y-4">${pillarAccordionsHtml}</div>
    </div>

    <div class="rounded-3xl bg-[#F8F7F2] border border-[#123C32]/12 p-6 sm:p-8 space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span class="text-xs font-bold uppercase tracking-[0.18em] text-[#087D58]">Official Charter Structure</span>
          <h3 class="font-display font-bold text-2xl text-[#123C32] mt-1">Four Core Governing Object Clauses</h3>
        </div>
        <a href="/#core-objectives" class="text-xs font-bold uppercase tracking-wider text-[#087D58] hover:text-[#123C32]">Inspect Interactive Clauses on Home &rarr;</a>
      </div>
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        ${CHARTER_CLAUSES.map(
          (c) => `
          <div class="p-5 rounded-2xl bg-white border border-[#123C32]/10 space-y-2">
            <span class="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-[#EAF0E9] text-[#087D58]">CLAUSE ${c.clauseNumber}</span>
            <h4 class="font-display font-bold text-base text-[#123C32]">${esc(c.shortLabel)}</h4>
            <p class="text-xs text-[#252B29]/75 leading-relaxed">${esc(c.subtitle)}</p>
          </div>`
        ).join("")}
      </div>
    </div>
  </div>
</section>

<section class="py-16 sm:py-20 bg-[#EAF0E9] border-y border-[#087D58]/20">
  <div class="max-w-4xl mx-auto px-5 sm:px-6 text-center space-y-6">
    ${headingBox({ eyebrow: "Non-Profit Philosophy", title: "Social Benefit Above Commercial Profit", description: "The foundation's objectives are to be pursued on a non-profit and charitable basis. Income generated or received is intended to be applied towards the organisation's stated objects in accordance with applicable laws.", align: "center", accent: "forest" })}
  </div>
</section>

<section class="py-16 sm:py-20 bg-[#F8F7F2]">
  <div class="max-w-4xl mx-auto px-5 sm:px-6">
    <div class="rounded-3xl bg-white border border-[#C6A052]/40 p-8 sm:p-12 text-center space-y-6 shadow-md">
      <h2 class="font-display font-bold text-3xl sm:text-4xl text-[#123C32]">Together, We Can Build a Stronger Future.</h2>
      <div class="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
        <a href="/charity-services" class="w-full sm:w-auto inline-flex items-center justify-center min-h-[50px] px-7 py-3 rounded-xl bg-white border-2 border-[#123C32]/20 text-[#123C32] font-bold text-sm hover:bg-[#EAF0E9]">Explore Charity Services &rarr;</a>
        <a href="/funds-and-donations" class="w-full sm:w-auto inline-flex items-center justify-center min-h-[50px] px-7 py-3 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-sm shadow-sm">Support Our Mission &rarr;</a>
      </div>
    </div>
  </div>
</section>`;

writePageFiles("about", wrapPage({
    title: "About",
    description: "About Uplift India by Scavex Foundation in Udumalpet: private non-government community unit serving Tirupur & Coimbatore with enterprise & scheme mentoring.",
    pathUrl: "/about",
    activeNav: "/about",
    bodyHtml: aboutBody,
    scripts: ["/js/home-charts.js"],
    pageType: "AboutPage",
    ogImage: REPRESENTATIVE_IMAGES.aboutVision,
    keywords: ["about Scavex Uplift", "non-profit governance India", "foundation mission and vision", "seven core pillars"],
    faqs: [
      {
        q: "What are the core pillars of Scavex Uplift India Foundation?",
        a: "The foundation operates across seven core institutional pillars covering Education and Skill Development, Social Welfare and Civic Responsibility, Environmental Sustainability and Agriculture, Women Welfare, Healthcare Awareness, Cultural and Spiritual Heritage, and Sports, Yoga, Cricket, and Science Innovation.",
      },
      {
        q: "Is Scavex Uplift India Foundation operated on a non-profit basis?",
        a: "Yes. Scavex Uplift India Foundation is operated strictly on a non-profit, charitable basis with transparent governance and documented community programmes.",
      },
    ],
  })
);

// 3. CHARITY SERVICES (public/charity-services.html)
const catSections = ENRICHED_CATEGORIES.map((cat, idx) => {
  const bg = idx % 3 === 0 ? "bg-[#F8F7F2]" : idx % 3 === 1 ? "bg-[#EAF0E9]/70" : "bg-white";
  const donateHref = `/funds-and-donations?purpose=${encodeURIComponent(cat.donationCategory)}#donation-form`;
  return `
  <section id="${cat.id}" class="py-16 sm:py-24 ${bg} border-b border-[#123C32]/12 scroll-mt-24">
    <div class="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      <div class="lg:col-span-5 space-y-5 ${idx % 2 === 1 ? "lg:order-2" : ""}">
        <figure class="rounded-3xl overflow-hidden bg-white p-3 border border-[#123C32]/14 shadow-md">
          <div class="relative rounded-2xl overflow-hidden h-[240px] sm:h-[320px]"><img src="${cat.image.src}" alt="${esc(cat.image.alt)}" loading="lazy" class="w-full h-full object-cover" /></div>
          <figcaption class="px-3 pt-3 pb-1 text-[11px] text-[#252B29]/70">${esc(cat.image.caption)}</figcaption>
        </figure>
        <div class="rounded-2xl bg-white border border-[#123C32]/12 p-5 shadow-2xs space-y-2.5">
          <span class="text-[10px] font-bold uppercase tracking-[0.18em] text-[#8B6821]">Institutional Scope Note</span>
          <p class="text-xs sm:text-sm text-[#252B29]/80 leading-relaxed">${esc(cat.objectiveNote)}</p>
        </div>
      </div>
      <div class="lg:col-span-7 space-y-6 ${idx % 2 === 1 ? "lg:order-1" : ""}">
        <div class="rounded-3xl bg-white border border-[#123C32]/15 p-6 sm:p-8 shadow-[0_12px_34px_rgba(18,60,50,0.06)] relative overflow-hidden">
          <div aria-hidden="true" class="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#087D58] via-[#C6A052] to-[#123C32]"></div>
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div class="flex flex-wrap items-center gap-2">
              <span class="inline-block text-xs font-mono font-bold px-3 py-1 rounded-full bg-[#123C32] text-[#E9D8AE]">CATEGORY ${cat.number}</span>
              <span class="inline-block text-xs font-mono font-bold px-3 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] border border-[#087D58]/20">Objectives #${cat.startLabel}&ndash;#${cat.endLabel}</span>
            </div>
            <a href="#directory-top" class="text-[11px] font-bold uppercase tracking-wider text-[#087D58] hover:text-[#123C32]">&uarr; All Categories</a>
          </div>
          <h2 class="font-display font-bold text-2xl sm:text-3xl text-[#123C32] border-l-4 border-[#087D58] pl-4">${esc(cat.title)}</h2>
          <p class="text-sm sm:text-base text-[#252B29]/85 leading-relaxed mt-3">${esc(cat.description)}</p>
        </div>

        <div class="space-y-3">
          <div class="flex items-center justify-between px-1">
            <h3 class="text-xs font-bold uppercase tracking-[0.18em] text-[#087D58]">Highlighted Focus Initiatives (${cat.indexedItems.length})</h3>
            <span class="text-[11px] font-mono font-bold text-[#8B6821]">#${cat.startLabel}–#${cat.endLabel} of ${totalSubs}</span>
          </div>
          <ul class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            ${cat.indexedItems
              .map(
                (item) => `
              <li class="obj-tile-highlight rounded-2xl bg-white border border-[#123C32]/14 border-l-4 ${cat.accentClass} p-4 sm:p-5 shadow-2xs flex flex-col justify-between gap-2.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="px-2.5 py-0.5 rounded-lg bg-[#F8F7F2] border border-[#C6A052]/40 font-mono text-[11px] font-bold text-[#123C32]">#${item.globalNumber}</span>
                  <span class="text-[10px] font-mono font-bold uppercase text-[#087D58]">Item ${item.localNumber}</span>
                </div>
                <p class="font-display font-bold text-sm sm:text-base text-[#123C32] leading-snug">${esc(item.title)}</p>
              </li>`
              )
              .join("")}
          </ul>
        </div>

        <div class="flex flex-wrap gap-3.5 pt-2">
          <a href="${donateHref}" class="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white text-xs font-bold uppercase tracking-wider shadow-sm">Support Category ${cat.number} &rarr;</a>
          <a href="/join-with-us" class="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl border border-[#123C32]/25 bg-white text-[#123C32] text-xs font-bold uppercase tracking-wider hover:bg-[#EAF0E9]">Join With Us</a>
        </div>
      </div>
    </div>
  </section>`;
}).join("");

const searchMetaJson = esc(JSON.stringify(CHARITY_CATEGORIES.map((c) => ({ id: c.id, number: c.number, title: c.title, description: c.description, subcategories: c.subcategories }))));

const servicesBody = `
<section id="directory-top" class="relative pt-32 pb-16 lg:pt-40 lg:pb-20 light-mesh-hero border-b border-[#123C32]/10 overflow-hidden scroll-mt-24">
  <div aria-hidden="true" class="absolute inset-0 light-institutional-grid opacity-70 pointer-events-none"></div>
  <div class="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
    ${breadcrumbsHtml([{ label: "Home", href: "/" }, { label: "Charity Services", href: "/charity-services" }])}
    <div class="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
      <div class="lg:col-span-8 space-y-6">
        ${headingBox({ eyebrow: "Institutional Service Directory", title: "Charity Services & Development Objectives", description: `Scavex Uplift India Foundation aims to promote social progress across ${totalCats} structured charitable categories and ${totalSubs} focus areas.`, tag: "h1", accent: "emerald" })}
      </div>
      <div class="lg:col-span-4">
        <figure class="rounded-3xl overflow-hidden bg-white p-2.5 border border-[#123C32]/12 shadow-lg">
          <div class="relative rounded-2xl overflow-hidden h-[200px] sm:h-[240px]"><img src="${REPRESENTATIVE_IMAGES.educationSkills.src}" alt="${esc(REPRESENTATIVE_IMAGES.educationSkills.alt)}" fetchpriority="high" class="w-full h-full object-cover" /></div>
          <figcaption class="px-3 pt-2.5 pb-1 text-[11px] text-[#252B29]/70 flex items-center justify-between gap-2"><span>${totalCats} Categories • ${totalSubs} Initiatives</span><span class="font-bold text-[#087D58]">Full Directory</span></figcaption>
        </figure>
      </div>
    </div>
    ${guideBannerHtml("How to Browse This Directory", [
      "Search by keyword or click any category tag below to jump directly to its section",
      "Explore category counts visually using the Scope Chart",
      "Click Support This Objective or Join With Us inside any category",
    ])}
    <search class="rounded-2xl bg-white border border-[#123C32]/15 p-5 sm:p-6 shadow-sm space-y-4 block">
      <form onsubmit="return false" class="flex flex-col sm:flex-row sm:items-center gap-3">
        <div class="relative flex-1">
          <label for="charity-directory-search" class="visually-hidden">Search charitable services and initiatives</label>
          <input id="charity-directory-search" type="search" placeholder="Search initiatives (e.g., cricket, yoga, farming, civic, language, space, women)..." autocorrect="off" autocapitalize="none" spellcheck="false" class="field-control pr-10 text-sm" />
          <button type="button" id="charity-search-clear" hidden aria-label="Clear search" class="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full hover:bg-[#EAF0E9] text-[#123C32]">&times;</button>
        </div>
        <span id="charity-search-status" class="text-xs font-semibold text-[#252B29]/70 shrink-0">${totalCats} Categories • ${totalSubs} Initiatives</span>
      </form>
      <div id="charity-search-results" hidden aria-live="polite" data-categories-json="${searchMetaJson}" class="pt-2 border-t border-[#123C32]/10"></div>
    </search>
    <nav aria-label="Service Categories" class="flex flex-wrap gap-2">
      ${CHARITY_CATEGORIES.map((c) => `<a href="#${c.id}" class="px-3.5 py-2 rounded-lg bg-white hover:bg-[#EAF0E9] border border-[#123C32]/15 text-xs font-semibold text-[#123C32] shadow-2xs"><span class="text-[#087D58] font-mono mr-1.5">${c.number}.</span>${esc(c.title)}</a>`).join("")}
    </nav>
  </div>
</section>
<section class="py-12 sm:py-16 bg-[#F8F7F2] border-b border-[#123C32]/10">
  <div class="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8">${mandateScopeChartHtml()}</div>
</section>
${catSections}
<section class="py-16 bg-[#F8F7F2]">
  <div class="max-w-4xl mx-auto px-5 sm:px-6">
    <div class="rounded-3xl bg-white border border-[#C6A052]/40 p-8 sm:p-12 text-center space-y-5 shadow-md">
      <h2 class="font-display font-bold text-3xl text-[#123C32]">Support These Charitable Objectives</h2>
      <div class="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
        <a href="/funds-and-donations" class="w-full sm:w-auto inline-flex items-center justify-center min-h-[50px] px-7 py-3 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-sm uppercase tracking-wider">Make a Contribution &rarr;</a>
        <a href="/join-with-us" class="w-full sm:w-auto inline-flex items-center justify-center min-h-[50px] px-7 py-3 rounded-xl bg-white border-2 border-[#123C32]/20 text-[#123C32] font-bold text-sm uppercase tracking-wider">Join With Us</a>
      </div>
    </div>
  </div>
</section>`;

writePageFiles("charity-services", wrapPage({
    title: "Charity Services",
    description: "Uplift India charity services by Scavex Foundation: enterprise mentoring, welfare drives, youth skills, health camps & scheme paperwork checklists.",
    pathUrl: "/charity-services",
    activeNav: "/charity-services",
    bodyHtml: servicesBody,
    scripts: ["/js/home-charts.js"],
    pageType: "CollectionPage",
    ogImage: REPRESENTATIVE_IMAGES.educationSkills,
    includeFocusList: true,
    keywords: ["charitable services India", "community welfare programmes", "youth cricket coaching", "science and space awareness"],
    faqs: [
      {
        q: "What charitable services does Scavex Uplift India Foundation provide?",
        a: "The foundation runs programmes across 12 focus areas including Education & Skill Development, Social Welfare & Humanitarian Relief, Civic Responsibility, Environmental Sustainability, Sustainable Agriculture, Women Welfare, Healthcare & Yoga Wellbeing, Cultural Heritage, Sports & Cricket Development, and Science & Space Awareness.",
      },
    ],
  })
);

// 4. FUNDS AND DONATIONS (public/funds-and-donations.html)
const donationsBody = `
<section class="relative pt-32 pb-16 lg:pt-40 lg:pb-20 light-mesh-hero border-b border-[#123C32]/10 overflow-hidden">
  <div aria-hidden="true" class="absolute inset-0 light-institutional-grid opacity-70 pointer-events-none"></div>
  <div class="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
    ${breadcrumbsHtml([{ label: "Home", href: "/" }, { label: "Funds and Donations", href: "/funds-and-donations" }])}
    <div class="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      <div class="lg:col-span-7 space-y-6">
        ${headingBox({ eyebrow: "Funds & Voluntary Contributions", title: "Your Contribution Can Support Meaningful Change", tag: "h1", accent: "gold" })}
        <div class="rounded-2xl bg-white/95 border border-[#123C32]/12 p-6 space-y-3 text-base sm:text-lg text-[#252B29]/85 leading-relaxed shadow-2xs">
          <p>Support the charitable objectives of <span class="font-brand text-[0.82em] text-[#123C32]">SCAVEX UPLIFT INDIA FOUNDATION</span> through voluntary contributions on our official Razorpay portal.</p>
          <p>Your contribution supports education, environmental sustainability, agricultural development, women's welfare, public health awareness, community development, cultural preservation and sports development.</p>
        </div>
      </div>
      <div class="lg:col-span-5">
        <div class="rounded-3xl bg-white border border-[#C6A052]/50 p-6 sm:p-7 shadow-[0_18px_48px_rgba(18,60,50,0.08)] space-y-5 relative overflow-hidden">
          <div aria-hidden="true" class="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#123C32] via-[#C6A052] to-[#087D58]"></div>
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="px-3 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-xs font-bold uppercase tracking-wider">Verified Razorpay Portal</span>
            <span class="font-mono text-[11px] font-bold text-[#8B6821]">@scavexupliftindiafoundation</span>
          </div>
          <div class="p-4 rounded-2xl bg-[#EAF0E9]/70 border border-[#087D58]/25 text-xs sm:text-sm text-[#123C32] leading-relaxed">
            <strong class="block font-display text-sm text-[#123C32] mb-1">&#10003; Pay With Confidence</strong>
            Pay with confidence &mdash; you will receive the official invoice / donation receipt within <strong>24 hours</strong> after your contribution is completed.
          </div>
          <div class="grid grid-cols-2 gap-3 text-xs">
            <div class="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#123C32]/10 font-semibold text-[#123C32]">&#10003; Official Razorpay.me</div>
            <div class="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#123C32]/10 font-semibold text-[#123C32]">&#10003; Invoice Within 24h</div>
            <div class="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#123C32]/10 font-semibold text-[#123C32]">&#10003; UPI, Cards &amp; NetBanking</div>
            <div class="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#123C32]/10 font-semibold text-[#123C32]">&#10003; Bank-Grade Encryption</div>
          </div>
          <a href="${RAZORPAY_ME_URL}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center gap-2 w-full min-h-[52px] px-5 py-3.5 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] hover:from-[#087D58] hover:to-[#123C32] text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-md transition-all">Click Here to Donate Us &rarr;</a>
        </div>
      </div>
    </div>
    ${guideBannerHtml("How to Contribute Safely in 3 Simple Steps", [
      "Step 1: Click 'Click Here to Donate Us' to open our official Razorpay link (razorpay.me/@scavexupliftindiafoundation)",
      "Step 2: Enter any amount you wish and pay via UPI, Cards, NetBanking, or approved wallets over Razorpay SSL",
      "Step 3: Pay with confidence — receive your official invoice / donation receipt within 24 hours",
    ])}
  </div>
</section>

<section id="donation-form" class="py-14 sm:py-20 bg-white border-b border-[#123C32]/10 scroll-mt-24">
  <div class="max-w-[1220px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
    <div class="rounded-3xl bg-gradient-to-br from-[#F8F7F2] via-white to-[#EAF0E9]/85 border-2 border-[#C6A052]/45 p-7 sm:p-12 shadow-[0_22px_60px_rgba(18,60,50,0.08)] relative overflow-hidden">
      <div aria-hidden="true" class="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#123C32] via-[#C6A052] to-[#087D58]"></div>
      <div class="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div class="lg:col-span-7 space-y-6">
          <div class="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF0E9] border border-[#087D58]/25">
            <span class="w-2 h-2 rounded-full bg-[#087D58]"></span>
            <span class="text-xs font-bold uppercase tracking-[0.16em] text-[#087D58]">Official Razorpay Payment Link</span>
          </div>
          <h2 class="font-display font-bold text-2xl sm:text-4xl text-[#123C32] leading-tight">Support <span class="font-brand text-[0.78em] block sm:inline mt-1 sm:mt-0">SCAVEX UPLIFT INDIA FOUNDATION</span> Directly &amp; Securely</h2>
          <p class="text-base sm:text-lg text-[#252B29]/85 leading-relaxed">Click the button below to proceed directly to our verified Razorpay payment portal. Every contribution is voluntary, processed through Razorpay's PCI-DSS certified gateway, and helps advance our charitable objectives across India.</p>
          <div class="p-5 rounded-2xl bg-white border border-[#087D58]/30 shadow-xs space-y-2">
            <p class="text-sm sm:text-base font-bold text-[#123C32] flex items-center gap-2"><span aria-hidden="true" class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#087D58] text-white text-xs">&#10003;</span> Pay With Confidence &mdash; Official Receipt / Invoice Within 24 Hours</p>
            <p class="text-xs sm:text-sm text-[#252B29]/80 leading-relaxed">Contribute with complete peace of mind. You will receive an instant payment confirmation from Razorpay upon transaction completion, and our Foundation team will issue your official Donation Receipt / Invoice within <strong>24 hours</strong>.</p>
          </div>
          <div class="flex flex-col sm:flex-row sm:items-center gap-4 pt-1">
            <a href="${RAZORPAY_ME_URL}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-3 min-h-[58px] px-8 py-4 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] hover:from-[#087D58] hover:to-[#123C32] text-white font-bold text-sm sm:text-base uppercase tracking-wider shadow-lg transition-all">Click Here to Donate Us &rarr;</a>
            <a href="/contact-us" class="inline-flex items-center justify-center min-h-[52px] px-6 py-3.5 rounded-xl bg-white border border-[#123C32]/20 hover:border-[#087D58] text-[#123C32] font-bold text-xs uppercase tracking-wider transition-colors">Need Help? Contact Foundation</a>
          </div>
          <p class="text-xs font-mono text-[#252B29]/70 break-all">Verified Destination: <a href="${RAZORPAY_ME_URL}" target="_blank" rel="noopener noreferrer" class="underline font-semibold text-[#087D58] hover:text-[#123C32]">https://razorpay.me/@scavexupliftindiafoundation</a></p>
        </div>
        <div class="lg:col-span-5 space-y-4">
          <div class="rounded-2xl bg-white border border-[#123C32]/12 p-5 sm:p-6 space-y-4 shadow-xs">
            <h3 class="font-display font-bold text-lg text-[#123C32] border-l-3 border-[#C6A052] pl-3">Why Donors Trust Our Portal</h3>
            <ul class="space-y-3.5 text-xs sm:text-sm text-[#252B29]/85">
              <li class="flex items-start gap-3">
                <span aria-hidden="true" class="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#EAF0E9] text-[#087D58] font-bold shrink-0">&#10003;</span>
                <span><strong class="text-[#123C32] block">Verified Merchant Handle</strong> Always verify the URL shows <code class="font-mono text-[#087D58] bg-[#F8F7F2] px-1 py-0.5 rounded">razorpay.me/@scavexupliftindiafoundation</code>.</span>
              </li>
              <li class="flex items-start gap-3">
                <span aria-hidden="true" class="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#EAF0E9] text-[#087D58] font-bold shrink-0">&#10003;</span>
                <span><strong class="text-[#123C32] block">Zero Card Data Stored Here</strong> Your UPI PIN, card number, and bank login are entered strictly inside Razorpay's encrypted environment.</span>
              </li>
              <li class="flex items-start gap-3">
                <span aria-hidden="true" class="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#EAF0E9] text-[#087D58] font-bold shrink-0">&#10003;</span>
                <span><strong class="text-[#123C32] block">Official 24-Hour Invoice / Receipt</strong> Every verified contribution receives a formal Foundation Donation Receipt / Invoice within 24 hours.</span>
              </li>
              <li class="flex items-start gap-3">
                <span aria-hidden="true" class="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#EAF0E9] text-[#087D58] font-bold shrink-0">&#10003;</span>
                <span><strong class="text-[#123C32] block">Dedicated Support Assistance</strong> Any payment question or receipt request is promptly handled via our <a href="/contact-us" class="underline font-semibold text-[#087D58]">Contact Us</a> desk.</span>
              </li>
            </ul>
          </div>
          <div class="p-4 rounded-2xl bg-[#F8F7F2] border border-[#C6A052]/40 text-xs text-[#252B29]/80 leading-relaxed">
            <strong>Important Disclosure:</strong> All contributions are voluntary and support the non-profit charitable objectives of <span class="font-brand text-[0.85em] text-[#123C32]">SCAVEX UPLIFT INDIA FOUNDATION</span>. An official <strong>Donation Receipt / Invoice</strong> (not a GST commercial sales invoice) is issued within 24 hours. Tax exemptions (80G/12AB) and FCRA eligibility are not claimed unless separately notified. Please review our <a href="/policies#donation-policy" class="underline font-semibold text-[#123C32]">Donation Policy</a> and <a href="/policies#refund-and-cancellation" class="underline font-semibold text-[#123C32]">Refund Policy</a>.
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="donation-categories-section" class="py-16 sm:py-24 bg-[#F8F7F2] border-b border-[#123C32]/10 scroll-mt-24">
  <div class="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
    ${headingBox({ eyebrow: "Areas We Advance", title: "Charitable Focus Areas Supported", description: "Explore the nine social-development areas supported by Scavex Uplift India Foundation. Click any area below to donate directly via Razorpay and receive your official invoice / receipt within 24 hours.", accent: "emerald" })}
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
      ${DONATION_CATEGORIES.map(
        (cat, cIdx) => `
        <article class="obj-tile-highlight rounded-3xl overflow-hidden bg-white border border-[#123C32]/14 shadow-sm flex flex-col justify-between transition-all">
          <div>
            <div class="relative h-44 bg-[#EAF0E9]"><img src="${cat.image.src}" alt="${esc(cat.image.alt)}" loading="lazy" class="w-full h-full object-cover" /><span class="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full bg-white/95 text-[10px] font-mono font-bold text-[#123C32]">AREA ${String(cIdx + 1).padStart(2, "0")}</span></div>
            <div class="p-6 space-y-2.5"><h3 class="font-display font-bold text-lg text-[#123C32] border-l-3 border-[#087D58] pl-3">${esc(cat.title)}</h3><p class="text-sm text-[#252B29]/80 leading-relaxed">${esc(cat.description)}</p></div>
          </div>
          <div class="px-6 pb-6"><a href="${RAZORPAY_ME_URL}" target="_blank" rel="noopener noreferrer" class="w-full min-h-[48px] px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#EAF0E9] hover:bg-[#123C32] text-[#123C32] hover:text-white inline-flex items-center justify-center transition-colors">Click Here to Donate Us &rarr;</a></div>
        </article>`
      ).join("")}
    </div>
  </div>
</section>

<section class="py-16 sm:py-20 bg-white border-t border-[#123C32]/10">
  <div class="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
    ${headingBox({ eyebrow: "Donation Transparency", title: "Responsible Contributions. Clear Records.", description: "Scavex Uplift India Foundation aims to conduct its activities on a non-profit and charitable basis, applying income towards its stated objectives in accordance with applicable laws.", accent: "emerald" })}
    <div class="grid sm:grid-cols-3 gap-5">
      <div class="p-6 rounded-2xl bg-[#F8F7F2] border border-[#123C32]/10 space-y-2"><h3 class="font-display font-bold text-base text-[#123C32]">Verified Razorpay Gateway</h3><p class="text-xs sm:text-sm text-[#252B29]/75">All contributions go directly through our official Razorpay page (<span class="font-mono">@scavexupliftindiafoundation</span>) with bank-grade encryption.</p></div>
      <div class="p-6 rounded-2xl bg-[#F8F7F2] border border-[#123C32]/10 space-y-2"><h3 class="font-display font-bold text-base text-[#123C32]">Invoice Within 24 Hours</h3><p class="text-xs sm:text-sm text-[#252B29]/75">Pay with confidence &mdash; every verified contributor receives an official Donation Receipt / Invoice within 24 hours.</p></div>
      <div class="p-6 rounded-2xl bg-[#F8F7F2] border border-[#123C32]/10 space-y-2"><h3 class="font-display font-bold text-base text-[#123C32]">Non-Profit Accountability</h3><p class="text-xs sm:text-sm text-[#252B29]/75">Income is applied strictly towards our charitable objectives in accordance with applicable Indian laws.</p></div>
    </div>
  </div>
</section>`;

writePageFiles("funds-and-donations", wrapPage({
    title: "Funds and Donations",
    description: "Support Scavex Foundation (Uplift India) via verified Razorpay (@scavexupliftindiafoundation). Official donation receipt issued within 24 hours.",
    pathUrl: "/funds-and-donations",
    activeNav: "/funds-and-donations",
    bodyHtml: donationsBody,
    ogImage: REPRESENTATIVE_IMAGES.humanitarianSupport,
    keywords: ["donate to NGO India", "Razorpay charity donation", "official donation receipt"],
    faqs: [
      {
        q: "How do I receive my donation receipt?",
        a: "Every verified Razorpay contribution receives an official foundation invoice and receipt within 24 hours.",
      },
      {
        q: "Are 80G or 12AB tax exemptions automatically implied?",
        a: "Voluntary donations are received in accordance with applicable Indian laws. Tax exemption claims such as 80G or 12AB are not implied unless separately verified and disclosed.",
      },
    ],
  })
);

// 5. JOIN WITH US (public/join-with-us.html)
const joinBody = `
<section class="relative pt-32 pb-16 lg:pt-40 lg:pb-20 light-mesh-hero border-b border-[#123C32]/10 overflow-hidden">
  <div aria-hidden="true" class="absolute inset-0 light-institutional-grid opacity-70 pointer-events-none"></div>
  <div class="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
    ${breadcrumbsHtml([{ label: "Home", href: "/" }, { label: "Join With Us", href: "/join-with-us" }])}
    <div class="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      <div class="lg:col-span-7 space-y-6">
        ${headingBox({ eyebrow: "Participation & Volunteering", title: "Be Part of Something Meaningful", tag: "h1", accent: "emerald" })}
        <div class="rounded-2xl bg-white/95 border border-[#123C32]/12 p-6 space-y-4 text-base sm:text-lg text-[#252B29]/85 leading-relaxed shadow-2xs">
          <p>Participate in the vision of <span class="font-brand text-[0.82em] text-[#123C32]">SCAVEX UPLIFT INDIA FOUNDATION</span> and contribute towards education, civic awareness, environmental sustainability, community development, agriculture, cultural preservation and sports development.</p>
          <div><a href="#volunteer-form" class="inline-flex items-center gap-2.5 min-h-[50px] px-7 py-3 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-md">BECOME A VOLUNTEER &darr;</a></div>
        </div>
      </div>
      <div class="lg:col-span-5">
        <figure class="rounded-3xl overflow-hidden bg-white p-2.5 border border-[#123C32]/12 shadow-lg">
          <div class="relative rounded-2xl overflow-hidden h-[240px] sm:h-[300px]"><img src="${REPRESENTATIVE_IMAGES.cricketDevelopment.src}" alt="${esc(REPRESENTATIVE_IMAGES.cricketDevelopment.alt)}" fetchpriority="high" class="w-full h-full object-cover" /></div>
          <figcaption class="px-3 pt-2.5 pb-1 text-[11px] text-[#252B29]/70 flex items-center justify-between gap-2"><span>${esc(REPRESENTATIVE_IMAGES.cricketDevelopment.caption)}</span><span class="font-bold text-[#087D58] shrink-0">6 Pathways</span></figcaption>
        </figure>
      </div>
    </div>
    ${guideBannerHtml("How to Apply in 3 Steps", [
      "Pick one of the six pathways below to pre-select your role",
      "Complete your profile, area of interest, and availability in the form",
      "Submit to receive a unique application reference number for review",
    ])}
  </div>
</section>

<section class="py-16 sm:py-24 bg-[#F8F7F2] border-b border-[#123C32]/10">
  <div class="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
    ${headingBox({ eyebrow: "Participation Pathways", title: "Six Ways to Participate", description: "Select any pathway card below to pre-select that participation mode in the registration form.", accent: "emerald" })}
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
      ${VOLUNTEER_PATHWAYS.map(
        (p) => `
        <article class="obj-tile-highlight rounded-3xl p-6 sm:p-7 border border-[#123C32]/14 border-l-4 border-l-[#087D58] bg-white flex flex-col justify-between shadow-sm transition-all">
          <div class="space-y-3"><span class="inline-block font-mono text-xs font-bold px-3 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] border border-[#087D58]/20">PATHWAY ${p.number}</span><h3 class="font-display font-bold text-xl text-[#123C32]">${esc(p.title)}</h3><p class="text-sm text-[#252B29]/80 leading-relaxed">${esc(p.description)}</p></div>
          <button type="button" data-select-pathway="${esc(p.participationType)}" class="mt-6 w-full min-h-[48px] px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#F8F7F2] text-[#123C32] border border-[#123C32]/15 hover:bg-[#123C32] hover:text-white transition-colors">Apply as ${esc(p.participationType)}</button>
        </article>`
      ).join("")}
    </div>
  </div>
</section>

<section id="volunteer-form" class="py-16 sm:py-24 bg-white scroll-mt-24">
  <div class="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
    <div id="vol-success-box" hidden role="status" aria-live="polite" class="rounded-3xl bg-[#F8F7F2] border-2 border-[#087D58]/35 p-8 sm:p-12 text-center space-y-5">
      <span class="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#087D58]">Application Recorded</span>
      <h2 class="font-display font-bold text-3xl text-[#123C32]">Thank You for Expressing Your Interest</h2>
      <p id="vol-success-msg" class="text-base text-[#252B29]/85 max-w-xl mx-auto"></p>
      <div class="inline-block px-5 py-3 rounded-xl bg-white border border-[#123C32]/15"><p class="text-xs font-bold uppercase text-[#252B29]/60">Application Reference</p><p id="vol-success-ref" class="font-mono font-bold text-lg text-[#123C32] mt-0.5"></p></div>
      <div><button type="button" id="vol-reset-btn" class="min-h-[46px] px-6 py-2.5 rounded-lg bg-[#123C32] text-white text-xs font-bold uppercase">Submit Another Application</button></div>
    </div>

    <form id="volunteer-application-form" class="rounded-3xl bg-[#F8F7F2] border border-[#123C32]/15 p-6 sm:p-10 lg:p-12 space-y-6">
      <div class="space-y-2"><span class="text-xs font-bold uppercase tracking-[0.2em] text-[#087D58]">Participation Application</span><h2 class="font-display font-bold text-3xl text-[#123C32]">Volunteer &amp; Supporter Registration Form</h2></div>
      <input id="vol-honeypot" type="text" name="website" tabindex="-1" aria-hidden="true" class="hidden" autocomplete="off" />
      <div id="vol-error-box" hidden role="alert" class="p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 text-sm"><span id="vol-error-text"></span></div>
      <fieldset class="space-y-2">
        <legend class="text-sm font-semibold text-[#123C32]">Preferred Participation *</legend>
        <div class="grid sm:grid-cols-2 gap-3">
          ${VOLUNTEER_PARTICIPATION_TYPES.map((t, i) => `<label class="flex items-center gap-3 min-h-[48px] px-4 py-2.5 rounded-lg border bg-white border-[#cbd3cf] cursor-pointer"><input type="radio" name="participationType" value="${esc(t)}" ${i === 0 ? "checked" : ""} class="accent-[#087D58] w-4 h-4" /><span class="text-sm">${esc(t)}</span></label>`).join("")}
        </div>
      </fieldset>
      <div class="grid sm:grid-cols-2 gap-5">
        <div class="sm:col-span-2"><label for="vol-name" class="block text-sm font-semibold text-[#123C32] mb-1.5">Full Name *</label><input id="vol-name" type="text" required autocomplete="name" class="field-control" /></div>
        <div><label for="vol-email" class="block text-sm font-semibold text-[#123C32] mb-1.5">Email Address *</label><input id="vol-email" type="email" required autocomplete="email" autocapitalize="none" spellcheck="false" class="field-control" /></div>
        <div><label for="vol-mobile" class="block text-sm font-semibold text-[#123C32] mb-1.5">Mobile Number *</label><input id="vol-mobile" type="tel" required autocomplete="tel" inputmode="tel" class="field-control" /></div>
        <div><label for="vol-country" class="block text-sm font-semibold text-[#123C32] mb-1.5">Country *</label><input id="vol-country" type="text" required autocomplete="country-name" value="India" class="field-control" /></div>
        <div><label for="vol-state" class="block text-sm font-semibold text-[#123C32] mb-1.5">State *</label><input id="vol-state" type="text" required autocomplete="address-level1" class="field-control" /></div>
        <div><label for="vol-city" class="block text-sm font-semibold text-[#123C32] mb-1.5">City *</label><input id="vol-city" type="text" required autocomplete="address-level2" class="field-control" /></div>
        <div><label for="vol-age" class="block text-sm font-semibold text-[#123C32] mb-1.5">Age (Optional)</label><input id="vol-age" type="text" inputmode="numeric" class="field-control" /></div>
        <div><label for="vol-occupation" class="block text-sm font-semibold text-[#123C32] mb-1.5">Occupation *</label><input id="vol-occupation" type="text" required autocomplete="organization-title" class="field-control" /></div>
        <div><label for="vol-interest" class="block text-sm font-semibold text-[#123C32] mb-1.5">Area of Interest *</label><select id="vol-interest" required class="field-control">${VOLUNTEER_INTEREST_AREAS.map((a) => `<option value="${esc(a)}">${esc(a)}</option>`).join("")}</select></div>
        <div class="sm:col-span-2"><label for="vol-availability" class="block text-sm font-semibold text-[#123C32] mb-1.5">Availability *</label><input id="vol-availability" type="text" required class="field-control" placeholder="e.g., Weekends, 4 hours/week" /></div>
        <div class="sm:col-span-2"><label for="vol-skills" class="block text-sm font-semibold text-[#123C32] mb-1.5">Skills and Experience *</label><textarea id="vol-skills" required class="field-control"></textarea></div>
        <div class="sm:col-span-2"><label for="vol-intro" class="block text-sm font-semibold text-[#123C32] mb-1.5">Short Introduction *</label><textarea id="vol-intro" required class="field-control"></textarea></div>
      </div>
      <div class="flex items-start gap-3"><input id="vol-privacy" type="checkbox" required class="mt-1 w-5 h-5 accent-[#087D58]" /><label for="vol-privacy" class="text-sm text-[#252B29]/90 cursor-pointer">I agree to the <a href="/policies#privacy-policy" class="underline font-semibold text-[#123C32]">Privacy Policy</a> and <a href="/policies#volunteer-disclaimer" class="underline font-semibold text-[#123C32]">Volunteer Participation Disclaimer</a>. *</label></div>
      <button type="submit" id="vol-submit-btn" class="w-full min-h-[54px] px-8 py-4 rounded-lg bg-[#123C32] text-white font-bold text-sm uppercase tracking-wider hover:bg-[#087D58] shadow-md">SUBMIT PARTICIPATION APPLICATION</button>
    </form>
  </div>
</section>`;

writePageFiles("join-with-us", wrapPage({
    title: "Join With Us",
    description: "Volunteer or join Uplift India by Scavex Foundation in Udumalpet, Tirupur & Coimbatore for enterprise mentoring, welfare drives & scheme guidance.",
    pathUrl: "/join-with-us",
    activeNav: "/join-with-us",
    bodyHtml: joinBody,
    scripts: ["/js/forms.js"],
    ogImage: REPRESENTATIVE_IMAGES.womenWelfare,
    keywords: ["volunteer India NGO", "join Scavex Uplift", "community mentoring", "sports volunteering"],
    faqs: [
      {
        q: "Who can join or volunteer with Scavex Uplift India Foundation?",
        a: "Students, educators, healthcare and sustainability advocates, sports coaches, and institutional partners across India can apply online via the Join With Us form.",
      },
    ],
  })
);

// 6. GALLERY (public/gallery.html)
const galleryBody = `
<section class="pt-32 pb-12 sm:pt-36 light-mesh-hero border-b border-[#123C32]/10">
  <div class="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
    ${breadcrumbsHtml([{ label: "Home", href: "/" }, { label: "Gallery", href: "/gallery" }])}
    <div class="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
      <div class="lg:col-span-8">
        ${headingBox({ eyebrow: "Visual Archive & Focus Areas", title: "Foundation Gallery", description: "Explore our thematic visual directory across ten development areas. Authentic foundation photographs and videos are published here as initiatives are conducted and documented.", tag: "h1", accent: "emerald" })}
      </div>
      <div class="lg:col-span-4">
        <figure class="rounded-3xl overflow-hidden bg-white p-2.5 border border-[#123C32]/12 shadow-lg">
          <div class="relative rounded-2xl overflow-hidden h-[200px] sm:h-[240px]"><img src="${REPRESENTATIVE_IMAGES.culturalHeritage.src}" alt="${esc(REPRESENTATIVE_IMAGES.culturalHeritage.alt)}" fetchpriority="high" class="w-full h-full object-cover" /></div>
          <figcaption class="px-3 pt-2.5 pb-1 text-[11px] text-[#252B29]/70 flex items-center justify-between gap-2"><span>10 Focus Categories</span><span class="font-bold text-[#087D58]">Masonry + Lightbox</span></figcaption>
        </figure>
      </div>
    </div>
    ${guideBannerHtml("How to Explore Gallery", [
      "Filter visuals by clicking any of the 10 development categories below",
      "Tap any photograph to open the full-screen lightbox viewer",
      "Use Left / Right arrows or Escape to browse cleanly",
    ])}
  </div>
</section>
<section class="py-12 sm:py-16">
  <div class="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
    <div class="p-4 sm:p-5 rounded-xl bg-[#EAF0E9] border border-[#087D58]/20 text-sm text-[#123C32]"><strong>Editorial Transparency:</strong> Items marked <em>Representative Thematic Visual</em> illustrate the foundation's charitable focus areas and do not depict past completed projects.</div>
    <div role="region" aria-label="Gallery category filters" class="flex flex-wrap gap-2">
      <button type="button" data-gal-cat="All" aria-pressed="true" class="min-h-[42px] px-4 py-2 rounded-full text-xs font-bold bg-[#123C32] text-white">All Categories</button>
      ${GALLERY_CATEGORIES.map((c) => `<button type="button" data-gal-cat="${esc(c)}" aria-pressed="false" class="min-h-[42px] px-4 py-2 rounded-full text-xs font-semibold bg-[#F8F7F2] text-[#123C32] border border-[#123C32]/12 hover:bg-[#EAF0E9]">${esc(c)}</button>`).join("")}
    </div>
    <div id="gallery-empty-state" hidden class="rounded-2xl bg-[#F8F7F2] border border-[#123C32]/15 p-12 text-center"><h2 class="font-display font-bold text-xl text-[#123C32]">No Published Media in This Category Yet</h2></div>
    <div id="gallery-masonry-grid" class="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
      ${REPRESENTATIVE_GALLERY_ITEMS.map(
        (item) => `
        <figure data-gal-item="1" data-category="${esc(item.category)}" data-title="${esc(item.title)}" data-caption="${esc(item.caption)}" data-src="${item.mediaUrl}" class="break-inside-avoid rounded-2xl overflow-hidden bg-white border border-[#123C32]/12 shadow-sm hover:shadow-md transition-shadow group">
          <div class="relative bg-[#123C32]">
            <button type="button" data-open-lightbox aria-label="View full-screen image: ${esc(item.title)}" class="block w-full text-left relative overflow-hidden cursor-zoom-in"><img src="${item.mediaUrl}" alt="${esc(item.title)}" loading="lazy" class="w-full h-[260px] object-cover group-hover:scale-[1.03] transition-transform duration-500" /></button>
            <span class="absolute bottom-3 left-3 px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-[#123C32]/85 text-[#E9D8AE] border border-[#C6A052]/40">Representative Thematic Visual</span>
          </div>
          <figcaption class="p-5 space-y-1.5"><p class="text-[11px] font-bold uppercase tracking-wider text-[#087D58]">${esc(item.category)}</p><h3 class="font-display font-bold text-lg text-[#123C32]">${esc(item.title)}</h3><p class="text-xs sm:text-sm text-[#252B29]/80 leading-relaxed">${esc(item.caption)}</p></figcaption>
        </figure>`
      ).join("")}
    </div>
    <dialog id="gallery-lightbox" aria-labelledby="lightbox-title" class="m-auto max-w-5xl w-[94vw] rounded-3xl bg-white text-[#252B29] border border-[#C6A052]/40 p-0 overflow-hidden shadow-2xl">
      <div class="flex flex-col">
        <div class="flex items-center justify-between px-6 py-4 bg-[#F8F7F2] border-b border-[#123C32]/10">
          <div><p id="lightbox-category" class="text-[11px] font-bold uppercase tracking-wider text-[#087D58]"></p><h2 id="lightbox-title" class="font-display font-bold text-lg text-[#123C32]"></h2></div>
          <button type="button" id="lightbox-close" autofocus aria-label="Close image viewer" class="w-10 h-10 rounded-lg bg-white border border-[#123C32]/15 text-[#123C32]">&times;</button>
        </div>
        <div class="relative bg-[#F8F7F2] flex items-center justify-center max-h-[68vh]">
          <img id="lightbox-img" src="" alt="" class="max-h-[68vh] w-auto max-w-full object-contain" />
          <button type="button" id="lightbox-prev" aria-label="Previous image" class="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/95 border border-[#123C32]/20 text-[#123C32]">&lsaquo;</button>
          <button type="button" id="lightbox-next" aria-label="Next image" class="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/95 border border-[#123C32]/20 text-[#123C32]">&rsaquo;</button>
        </div>
        <div class="px-6 py-4 bg-white border-t border-[#123C32]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#252B29]/80">
          <p id="lightbox-caption"></p><span id="lightbox-counter" class="font-mono font-bold text-[#087D58] shrink-0"></span>
        </div>
      </div>
    </dialog>
  </div>
</section>`;

writePageFiles("gallery", wrapPage({
    title: "Gallery",
    description: "Uplift India gallery by Scavex Foundation showcasing Udumalpet, Tirupur & Coimbatore community workshops, youth sports, health & ecology drives.",
    pathUrl: "/gallery",
    activeNav: "/gallery",
    bodyHtml: galleryBody,
    scripts: ["/js/gallery.js"],
    pageType: "CollectionPage",
    ogImage: REPRESENTATIVE_IMAGES.culturalHeritage,
    keywords: ["NGO media gallery", "community impact visuals", "Scavex Uplift gallery"],
  })
);

// 7. CONTACT US (public/contact-us.html)
const contactBody = `
<section class="pt-32 pb-12 sm:pt-36 sm:pb-16 light-mesh-hero border-b border-[#123C32]/10">
  <div class="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
    ${breadcrumbsHtml([{ label: "Home", href: "/" }, { label: "Contact Us", href: "/contact-us" }])}
    <div class="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
      <div class="lg:col-span-8">
        ${headingBox({ eyebrow: "Contact & Enquiries", title: "Connect With Scavex Uplift India Foundation", description: "For enquiries relating to the foundation's charitable objectives, participation opportunities, donations, volunteering and institutional collaboration, use the contact form to reach the organisation.", tag: "h1", accent: "emerald" })}
      </div>
      <div class="lg:col-span-4">
        <div class="rounded-3xl bg-white border border-[#C6A052]/45 p-6 shadow-md space-y-4">
          <span class="inline-block px-3 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-xs font-bold uppercase tracking-wider">Institutional Helpdesk</span>
          <p class="font-display font-bold text-lg text-[#123C32]">Structured Enquiry Routing</p>
          <p class="text-xs text-[#252B29]/75 leading-relaxed">Every submission is recorded securely with an immediate reference number across 7 enquiry categories.</p>
          <a href="#contact-enquiry-form" class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#087D58] hover:text-[#123C32]">Go to Enquiry Form &darr;</a>
        </div>
      </div>
    </div>
    ${guideBannerHtml("How Enquiries Work", [
      "Select the appropriate Enquiry Category (General, Donation, Volunteer, Institutional, etc.)",
      "Provide your contact details, subject, and message",
      "Submit to generate a unique reference number recorded for review",
    ])}
  </div>
</section>

<section class="py-12 sm:py-16">
  <div class="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
    <div class="lg:col-span-7">
      <div id="con-success-box" hidden role="status" aria-live="polite" class="rounded-2xl bg-[#F8F7F2] border-2 border-[#087D58]/35 p-8 sm:p-10 text-center space-y-4">
        <h2 class="font-display font-bold text-2xl sm:text-3xl text-[#123C32]">Enquiry Received</h2>
        <p id="con-success-msg" class="text-sm sm:text-base text-[#252B29]/85 max-w-lg mx-auto"></p>
        <div class="inline-block px-5 py-3 rounded-xl bg-white border border-[#123C32]/15"><p class="text-xs font-bold uppercase text-[#252B29]/60">Enquiry Reference Number</p><p id="con-success-ref" class="font-mono font-bold text-lg text-[#123C32] mt-0.5"></p></div>
        <div><button type="button" id="con-reset-btn" class="mt-2 min-h-[44px] px-5 py-2 rounded-lg bg-[#123C32] text-white text-xs font-bold uppercase">Send Another Enquiry</button></div>
      </div>

      <form id="contact-enquiry-form" class="rounded-2xl bg-[#F8F7F2] border border-[#123C32]/15 p-6 sm:p-10 space-y-5">
        <div><span class="text-xs font-bold uppercase tracking-[0.18em] text-[#087D58]">Direct Institutional Desk</span><h2 class="font-display font-bold text-2xl sm:text-3xl text-[#123C32]">Send an Enquiry</h2></div>
        <input id="con-honeypot" type="text" name="website" tabindex="-1" aria-hidden="true" class="hidden" autocomplete="off" />
        <div id="con-error-box" hidden role="alert" class="p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 text-sm"><span id="con-error-text"></span></div>
        <div class="grid sm:grid-cols-2 gap-5">
          <div><label for="contact-name" class="block text-sm font-semibold text-[#123C32] mb-1.5">Full Name *</label><input id="contact-name" type="text" required autocomplete="name" class="field-control" /></div>
          <div><label for="contact-email" class="block text-sm font-semibold text-[#123C32] mb-1.5">Email *</label><input id="contact-email" type="email" required autocomplete="email" autocapitalize="none" spellcheck="false" class="field-control" /></div>
          <div><label for="contact-mobile" class="block text-sm font-semibold text-[#123C32] mb-1.5">Mobile Number *</label><input id="contact-mobile" type="tel" required autocomplete="tel" inputmode="tel" class="field-control" /></div>
          <div><label for="contact-org" class="block text-sm font-semibold text-[#123C32] mb-1.5">Organisation (Optional)</label><input id="contact-org" type="text" autocomplete="organization" class="field-control" /></div>
          <div><label for="contact-category" class="block text-sm font-semibold text-[#123C32] mb-1.5">Enquiry Category *</label><select id="contact-category" required class="field-control">${ENQUIRY_CATEGORIES.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("")}</select></div>
          <div><label for="contact-subject" class="block text-sm font-semibold text-[#123C32] mb-1.5">Subject *</label><input id="contact-subject" type="text" required class="field-control" /></div>
          <div class="sm:col-span-2"><label for="contact-message" class="block text-sm font-semibold text-[#123C32] mb-1.5">Message *</label><textarea id="contact-message" required class="field-control"></textarea></div>
        </div>
        <div class="flex items-start gap-3"><input id="contact-privacy" type="checkbox" required class="mt-1 w-5 h-5 accent-[#087D58]" /><label for="contact-privacy" class="text-sm text-[#252B29]/90 cursor-pointer">I consent to <span class="font-brand text-[0.82em] text-[#123C32]">SCAVEX UPLIFT INDIA FOUNDATION</span> processing this enquiry in accordance with the <a href="/policies#privacy-policy" class="underline font-semibold text-[#123C32]">Privacy Policy</a>. *</label></div>
        <button type="submit" id="con-submit-btn" class="w-full sm:w-auto min-h-[52px] px-8 py-3.5 rounded-lg bg-[#123C32] text-white font-bold text-sm uppercase tracking-wider hover:bg-[#087D58] shadow-md">Submit Enquiry</button>
      </form>
    </div>
    <div class="lg:col-span-5 space-y-6">
      <div class="rounded-3xl bg-gradient-to-br from-white via-[#F8F7F2] to-[#EAF0E9]/80 border border-[#C6A052]/45 p-7 sm:p-8 space-y-5 shadow-sm relative overflow-hidden">
        <div aria-hidden="true" class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#087D58] via-[#C6A052] to-[#123C32]"></div>
        <div><span class="inline-block px-3 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-xs font-bold uppercase tracking-[0.18em]">Institutional Enquiries</span><h2 class="font-display font-bold text-2xl text-[#123C32] mt-2 border-l-4 border-[#087D58] pl-3">Dedicated Communication Desks</h2></div>
        <ul class="space-y-3 text-sm">
          <li class="p-3.5 rounded-xl bg-white border border-[#123C32]/10"><strong class="text-[#123C32]">Public &amp; General Enquiries:</strong> <span class="text-xs text-[#252B29]/75 block mt-0.5">Questions regarding stated charitable objectives and awareness initiatives.</span></li>
          <li class="p-3.5 rounded-xl bg-white border border-[#123C32]/10"><strong class="text-[#123C32]">Institutional Collaboration:</strong> <span class="text-xs text-[#252B29]/75 block mt-0.5">Proposals for lawful educational, environmental, cultural, or sports collaboration.</span></li>
          <li class="p-3.5 rounded-xl bg-white border border-[#123C32]/10"><strong class="text-[#123C32]">Volunteer Participation:</strong> <span class="text-xs text-[#252B29]/75 block mt-0.5">Questions regarding volunteering pathways or application status.</span></li>
          <li class="p-3.5 rounded-xl bg-white border border-[#123C32]/10"><strong class="text-[#123C32]">Donation-Related Enquiries:</strong> <span class="text-xs text-[#252B29]/75 block mt-0.5">Assistance with voluntary contributions, receipt verification, or payment queries.</span></li>
        </ul>
      </div>
      <div class="rounded-2xl bg-[#EAF0E9] border border-[#087D58]/20 p-6 space-y-2.5">
        <h3 class="font-display font-bold text-base text-[#123C32]">Udumalpet Community Desk &amp; Hours</h3>
        <p class="text-xs sm:text-sm text-[#252B29]/85 leading-relaxed"><strong>Address:</strong> 1/272 B, Vijaya Nagar, Erippalayam, Udumalpet, Tirupur, Tamil Nadu 642126</p>
        <p class="text-xs sm:text-sm text-[#252B29]/85 leading-relaxed"><strong>Weekday Hours:</strong> Monday – Friday, 08:00 AM – 05:00 PM IST (Closed Saturday &amp; Sunday)</p>
        <p class="text-xs text-[#252B29]/75 leading-relaxed">Private non-government community unit — never a state body. Paid services belong separately on <a href="https://www.scavex.in/" target="_blank" rel="noopener noreferrer" class="underline text-[#087D58]">Scavex</a> and <a href="https://www.josiyar.in/" target="_blank" rel="noopener noreferrer" class="underline text-[#087D58]">Josiyar.in</a>.</p>
      </div>
      <div class="rounded-2xl bg-[#F8F7F2] border border-[#123C32]/12 p-6 space-y-2">
        <h3 class="font-display font-bold text-base text-[#123C32]">Donation &amp; Receipt Assistance</h3>
        <p class="text-xs sm:text-sm text-[#252B29]/80">For questions regarding a past contribution or receipt, please submit a Donation Enquiry with your donation reference number.</p>
      </div>
    </div>
  </div>
</section>

<section class="py-16 bg-[#F8F7F2] border-t border-[#123C32]/10">
  <div class="max-w-4xl mx-auto px-5 sm:px-6"><div class="rounded-3xl bg-white border border-[#C6A052]/40 p-8 sm:p-12 text-center space-y-5 shadow-md"><h2 class="font-display font-bold text-3xl sm:text-4xl text-[#123C32]">Let's Work Together Towards a Better Tomorrow.</h2><div class="flex flex-col sm:flex-row justify-center gap-4 pt-2"><a href="/funds-and-donations" class="min-h-[48px] px-7 py-3 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-xs uppercase flex items-center justify-center">Support Our Mission</a><a href="/join-with-us" class="min-h-[48px] px-7 py-3 rounded-xl bg-white border-2 border-[#123C32]/20 text-[#123C32] font-bold text-xs uppercase flex items-center justify-center">Join With Us</a></div></div></div>
</section>`;

writePageFiles("contact-us", wrapPage({
    title: "Contact Us",
    description: "Contact Uplift India (Scavex Foundation) in Erippalayam, Udumalpet 642126 (Mon–Fri 08:00–17:00 IST) for mentoring, welfare & scheme checklists.",
    pathUrl: "/contact-us",
    activeNav: "/contact-us",
    bodyHtml: contactBody,
    scripts: ["/js/forms.js"],
    pageType: "ContactPage",
    ogImage: REPRESENTATIVE_IMAGES.scienceInnovation,
    keywords: ["contact Scavex Uplift India Foundation", "NGO enquiries India", "institutional partnership contact"],
    faqs: [
      {
        q: "How can I contact Scavex Uplift India Foundation?",
        a: "You can submit charitable, volunteer, donation, CSR, or institutional enquiries directly through the verified online form on the Contact Us page.",
      },
    ],
  })
);

// 8. POLICIES (public/policies.html)
const policiesBody = `
<section class="pt-28 sm:pt-36 pb-20 bg-white">
  <div class="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
    ${breadcrumbsHtml([{ label: "Home", href: "/" }, { label: "Policies & Disclosures", href: "/policies" }])}
    <div class="grid lg:grid-cols-12 gap-8 items-center">
      <div class="lg:col-span-8">
        ${headingBox({ eyebrow: "Governance & Legal Compliance", title: "Policies & Transparency Disclosures", description: "Governing terms, privacy protections, voluntary donation rules, and transparency disclosures applicable to Scavex Uplift India Foundation.", tag: "h1", accent: "emerald" })}
      </div>
      <div class="lg:col-span-4 rounded-3xl bg-[#F8F7F2] border border-[#C6A052]/40 p-6 space-y-3 shadow-2xs">
        <span class="inline-block px-3 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-xs font-bold uppercase tracking-wider">6 Governing Statements</span>
        <p class="font-display font-bold text-lg text-[#123C32]">Clear Legal &amp; Financial Standards</p>
        <p class="text-xs text-[#252B29]/75 leading-relaxed">Select any policy badge below to jump straight to its complete statutory disclosure.</p>
      </div>
    </div>
    <nav aria-label="Policy Sections" class="flex flex-wrap gap-2">
      ${LEGAL_POLICIES.map((p) => `<a href="#${p.id}" class="px-4 py-2 rounded-xl bg-[#F8F7F2] border border-[#123C32]/12 text-xs font-semibold text-[#123C32] hover:bg-[#EAF0E9]">${esc(p.title)}</a>`).join("")}
    </nav>
    <div class="grid lg:grid-cols-2 gap-6 sm:gap-8">
      ${LEGAL_POLICIES.map((p) => `<section id="${p.id}" class="rounded-3xl bg-[#F8F7F2] border border-[#123C32]/12 p-7 sm:p-9 space-y-4 scroll-mt-28"><h2 class="font-display font-bold text-2xl text-[#123C32] border-l-4 border-[#087D58] pl-3">${esc(p.title)}</h2><div class="space-y-3 text-sm sm:text-base text-[#252B29]/85 leading-relaxed">${p.body.map((b) => `<p>${esc(b)}</p>`).join("")}</div></section>`).join("")}
    </div>
  </div>
</section>`;

writePageFiles("policies", wrapPage({
    title: "Policies & Disclosures",
    description: "Scavex Foundation policies: non-government status, no-guarantee scheme guidance, commercial separation from Scavex.in & Josiyar.in, privacy & terms.",
    pathUrl: "/policies",
    activeNav: "/policies",
    bodyHtml: policiesBody,
    ogImage: REPRESENTATIVE_IMAGES.healthcareWellbeing,
    keywords: ["NGO privacy policy", "donation and refund policy", "financial transparency statement"],
  })
);

// 8B. CSR & FCRA (public/csr-and-fcra.html)
const csrPillars = [
  {
    num: "01",
    title: "Access to Education",
    desc: "Advancing academic learning, vocational skill readiness, employability workshops, media literacy, and scientific curiosity for underserved learners.",
    href: "/charity-services#education-skill-development",
    accent: "border-l-[#087D58]",
  },
  {
    num: "02",
    title: "Access to Healthcare",
    desc: "Promoting preventive healthcare education, yoga, mental and physical wellbeing, hygiene awareness, and vital community health campaigns.",
    href: "/charity-services#healthcare-public-wellbeing",
    accent: "border-l-[#C6A052]",
  },
  {
    num: "03",
    title: "Economic Opportunities",
    desc: "Supporting self-employment readiness, women's welfare, entrepreneurship awareness programmes (EAP), innovation, and resilient livelihoods.",
    href: "/charity-services#women-welfare-entrepreneurship",
    accent: "border-l-[#123C32]",
  },
  {
    num: "04",
    title: "Healthy Environment",
    desc: "Working towards environmental sustainability, natural resource conservation, ecological balance, climate awareness, and sustainable agriculture.",
    href: "/charity-services#environmental-sustainability",
    accent: "border-l-[#087D58]",
  },
];

const csrApproaches = [
  {
    code: "PARTNERSHIP 01",
    title: "Strategic Partnerships",
    body: "Collaborating with mission-aligned corporate institutions, educational bodies, and social stakeholders within applicable statutory frameworks to amplify social impact.",
  },
  {
    code: "ENGAGEMENT 02",
    title: "Community Engagement",
    body: "Centering local participation, citizen empowerment, and grassroots awareness so communities become active co-creators in long-term development.",
  },
  {
    code: "INNOVATION 03",
    title: "Innovative Social Initiatives",
    body: "Designing practical, research-informed awareness, livelihood, and training programmes suited to evolving social, rural, and youth needs.",
  },
  {
    code: "IMPACT 04",
    title: "Measurable & Lasting Impact",
    body: "Upholding transparent recordkeeping, clear milestone documentation, and non-profit application of income solely towards stated charitable objectives.",
  },
];

const csrBody = `
<section class="relative pt-32 pb-16 lg:pt-40 lg:pb-20 light-mesh-hero border-b border-[#123C32]/10 overflow-hidden">
  <div aria-hidden="true" class="absolute inset-0 light-institutional-grid opacity-70 pointer-events-none"></div>
  <div class="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
    ${breadcrumbsHtml([{ label: "Home", href: "/" }, { label: "CSR & FCRA", href: "/csr-and-fcra" }])}
    ${headingBox({
      eyebrow: "Institutional Partnerships & Compliance",
      title: "CSR & FCRA Framework",
      description: "At Scavex Foundation, we envision an inclusive and sustainable society where every individual has access to education, healthcare, economic opportunities and a healthy environment. Through strategic partnerships, community engagement and innovative social development initiatives, we strive to create measurable and lasting impact.",
      tag: "h1",
      accent: "gold",
    })}
    ${guideBannerHtml("CSR & FCRA Overview", [
      "Review our core CSR impact vision across education, healthcare, livelihoods, and environment",
      "Explore our structured partnership & community engagement model",
      "Inspect our statutory FCRA, 80G/12AB, and institutional compliance posture",
    ])}
  </div>
</section>

<section class="py-16 sm:py-24 bg-[#F8F7F2] border-b border-[#123C32]/10">
  <div class="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
    <div class="lg:col-span-7 space-y-6">
      <div class="rounded-3xl bg-white border border-[#C6A052]/45 p-6 sm:p-9 shadow-[0_14px_40px_rgba(18,60,50,0.06)] relative overflow-hidden">
        <div aria-hidden="true" class="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#087D58] via-[#C6A052] to-[#123C32]"></div>
        <span class="inline-block px-3 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-[11px] font-bold uppercase tracking-[0.18em] mb-3">Our CSR Partnership Vision</span>
        <blockquote class="font-editorial italic text-2xl sm:text-3xl text-[#123C32] leading-snug border-l-4 border-[#087D58] pl-5">
          &ldquo;At Scavex Foundation, we envision an inclusive and sustainable society where every individual has access to education, healthcare, economic opportunities and a healthy environment. Through strategic partnerships, community engagement and innovative social development initiatives, we strive to create measurable and lasting impact.&rdquo;
        </blockquote>
        <p class="mt-5 text-sm sm:text-base text-[#252B29]/85 leading-relaxed">
          <span class="font-brand text-[0.82em] text-[#123C32]">SCAVEX UPLIFT INDIA FOUNDATION</span> aligns its corporate social responsibility collaboration objectives with inclusive national development priorities—connecting responsible institutional support with long-term community benefit.
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        ${csrPillars
          .map(
            (p) => `
          <a href="${p.href}" class="obj-tile-highlight rounded-2xl bg-white border border-[#123C32]/14 border-l-4 ${p.accent} p-5 flex flex-col justify-between gap-2.5 shadow-2xs">
            <div class="space-y-1.5">
              <span class="inline-block px-2.5 py-0.5 rounded-md bg-[#F8F7F2] border border-[#C6A052]/40 font-mono text-[11px] font-bold text-[#087D58]">FOCUS ${p.num}</span>
              <h2 class="font-display font-bold text-lg text-[#123C32]">${esc(p.title)}</h2>
              <p class="text-xs sm:text-sm text-[#252B29]/80 leading-relaxed">${esc(p.desc)}</p>
            </div>
            <span class="text-xs font-bold uppercase tracking-wider text-[#087D58]">Explore Initiatives &rarr;</span>
          </a>`
          )
          .join("")}
      </div>
    </div>

    <div class="lg:col-span-5 space-y-5">
      <figure class="rounded-3xl overflow-hidden bg-white p-3 border border-[#123C32]/12 shadow-lg">
        <div class="relative rounded-2xl overflow-hidden h-[260px] sm:h-[340px]">
          <img src="${REPRESENTATIVE_IMAGES.heroCommunity.src}" alt="${esc(REPRESENTATIVE_IMAGES.heroCommunity.alt)}" loading="lazy" class="w-full h-full object-cover" />
        </div>
        <figcaption class="px-3 pt-3 pb-1 text-xs text-[#252B29]/70">${esc(REPRESENTATIVE_IMAGES.heroCommunity.caption)}</figcaption>
      </figure>
      <div class="rounded-2xl bg-white border border-[#123C32]/12 p-6 space-y-3 shadow-2xs">
        <span class="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8B6821]">CSR Alignment Principles</span>
        <ul class="space-y-2 text-xs sm:text-sm text-[#252B29]/85">
          <li class="flex items-start gap-2.5"><span class="text-[#087D58] font-bold" aria-hidden="true">&#10003;</span><span>Non-profit charitable application of funds solely towards stated objects.</span></li>
          <li class="flex items-start gap-2.5"><span class="text-[#087D58] font-bold" aria-hidden="true">&#10003;</span><span>Alignment with education, healthcare, livelihoods, and environmental stewardship.</span></li>
          <li class="flex items-start gap-2.5"><span class="text-[#087D58] font-bold" aria-hidden="true">&#10003;</span><span>Transparent documentation and formal collaboration agreements subject to law.</span></li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="py-16 sm:py-24 bg-white border-b border-[#123C32]/10">
  <div class="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
    ${headingBox({
      eyebrow: "How Impact Is Built",
      title: "Partnership & Execution Philosophy",
      description: "Our development approach integrates institutional partnerships, grassroots community involvement, and structured accountability.",
      accent: "emerald",
    })}
    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
      ${csrApproaches
        .map(
          (a) => `
        <article class="obj-tile-highlight rounded-3xl bg-[#F8F7F2] border border-[#123C32]/14 p-6 space-y-3 flex flex-col justify-between">
          <div class="space-y-2.5">
            <span class="inline-block px-3 py-1 rounded-full bg-white border border-[#C6A052]/40 font-mono text-[10px] font-bold text-[#8B6821]">${a.code}</span>
            <h3 class="font-display font-bold text-xl text-[#123C32]">${esc(a.title)}</h3>
            <p class="text-sm text-[#252B29]/80 leading-relaxed">${esc(a.body)}</p>
          </div>
        </article>`
        )
        .join("")}
    </div>
  </div>
</section>

<section class="py-16 sm:py-24 light-sage-wash border-b border-[#123C32]/10">
  <div class="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
    ${headingBox({
      eyebrow: "FCRA & Regulatory Governance",
      title: "Statutory Compliance & Transparency Disclosures",
      description: "Clear legal disclosures governing CSR collaborations, domestic voluntary contributions, and Foreign Contribution (Regulation) Act (FCRA) applicability.",
      accent: "forest",
    })}
    <div class="grid lg:grid-cols-3 gap-6">
      <article class="rounded-3xl bg-white border border-[#123C32]/14 p-7 space-y-3 shadow-sm">
        <span class="inline-block px-3 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-xs font-bold uppercase tracking-wider">CSR Collaboration Policy</span>
        <h3 class="font-display font-bold text-xl text-[#123C32]">Corporate &amp; Institutional Partnerships</h3>
        <p class="text-sm text-[#252B29]/85 leading-relaxed">Corporate Social Responsibility engagements with <span class="font-brand text-[0.82em] text-[#123C32]">SCAVEX UPLIFT INDIA FOUNDATION</span> are subject to applicable Indian company laws, formal partnership documentation, CSR-1 / statutory verification where required, and transparent fund-application records.</p>
      </article>
      <article class="rounded-3xl bg-white border border-[#123C32]/14 p-7 space-y-3 shadow-sm">
        <span class="inline-block px-3 py-1 rounded-full bg-[#FAF6EC] border border-[#C6A052]/40 text-[#8B6821] text-xs font-bold uppercase tracking-wider">FCRA Compliance Statement</span>
        <h3 class="font-display font-bold text-xl text-[#123C32]">Foreign Contribution Regulation Act (FCRA)</h3>
        <p class="text-sm text-[#252B29]/85 leading-relaxed">In accordance with Indian law, foreign contributions governed by the Foreign Contribution (Regulation) Act (FCRA) may only be accepted or processed where valid statutory FCRA registration or prior permission is formally held and verified. Until formally notified, this portal does not solicit FCRA foreign contributions.</p>
      </article>
      <article class="rounded-3xl bg-white border border-[#123C32]/14 p-7 space-y-3 shadow-sm">
        <span class="inline-block px-3 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-xs font-bold uppercase tracking-wider">Receipts &amp; Tax Clarity</span>
        <h3 class="font-display font-bold text-xl text-[#123C32]">Accurate Financial Documentation</h3>
        <p class="text-sm text-[#252B29]/85 leading-relaxed">Verified voluntary domestic contributions receive an official electronic <strong>Donation Receipt</strong> (PDF). Tax exemption claims (such as Section 80G or 12AB under the Income-tax Act) are not represented or implied unless valid statutory approvals are formally verified and published.</p>
      </article>
    </div>
  </div>
</section>

<section class="py-16 sm:py-20 bg-[#F8F7F2]">
  <div class="max-w-4xl mx-auto px-5 sm:px-6">
    <div class="rounded-3xl bg-white border border-[#C6A052]/45 p-8 sm:p-12 text-center space-y-6 shadow-md">
      <span class="inline-block px-3.5 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-xs font-bold uppercase tracking-[0.18em]">Partner With Scavex Foundation</span>
      <h2 class="font-display font-bold text-3xl sm:text-4xl text-[#123C32]">Explore Strategic Social Impact Collaborations</h2>
      <p class="text-sm sm:text-base text-[#252B29]/80 max-w-2xl mx-auto leading-relaxed">Connect with our institutional desk regarding CSR discussions, compliance documentation inquiries, or philanthropic collaboration.</p>
      <div class="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
        <a href="/contact-us" class="w-full sm:w-auto inline-flex items-center justify-center min-h-[50px] px-7 py-3 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-sm uppercase tracking-wider shadow-sm">Submit Institutional Enquiry &rarr;</a>
        <a href="/funds-and-donations" class="w-full sm:w-auto inline-flex items-center justify-center min-h-[50px] px-7 py-3 rounded-xl bg-white border-2 border-[#123C32]/20 text-[#123C32] font-bold text-sm uppercase tracking-wider hover:bg-[#EAF0E9]">Support Voluntary Fund</a>
      </div>
    </div>
  </div>
</section>`;

writePageFiles("csr-and-fcra", wrapPage({
    title: "CSR & FCRA",
    description: "CSR partnerships & FCRA disclosures for Scavex Foundation (Uplift India), a private community unit serving Udumalpet, Tirupur & Coimbatore.",
    pathUrl: "/csr-and-fcra",
    activeNav: "/csr-and-fcra",
    bodyHtml: csrBody,
    ogImage: REPRESENTATIVE_IMAGES.environmentAgriculture,
    keywords: ["CSR partnerships India", "FCRA compliance disclosure", "corporate social responsibility NGO"],
    faqs: [
      {
        q: "Does Scavex Uplift India Foundation collaborate on CSR initiatives?",
        a: "Yes. The foundation welcomes structured Corporate Social Responsibility (CSR) collaborations aligned with education, sustainability, women welfare, healthcare awareness, and sports development, alongside transparent statutory disclosures.",
      },
    ],
  })
);

// 9. ADMIN (public/admin.html)
const adminBody = `
<div id="admin-login-screen" class="min-h-screen light-mesh-hero flex flex-col justify-center items-center px-4 py-12">
  <div class="w-full max-w-md rounded-3xl bg-white p-8 sm:p-10 shadow-xl border border-[#C6A052]/40 space-y-6">
    <div class="flex flex-col items-center text-center space-y-3">
      <img src="/images/scavex-logo.webp" alt="Scavex Logo" width="1560" height="463" class="h-10 w-auto object-contain" />
      <span class="font-brand text-[9px] text-[#123C32]">UPLIFT INDIA FOUNDATION</span>
      <span class="px-3 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-xs font-bold uppercase">Internal Administration</span>
      <h1 class="font-display font-bold text-2xl text-[#123C32]">Authorised Sign In</h1>
    </div>
    <form id="admin-login-form" class="space-y-4">
      <p id="admin-login-error" hidden role="alert" class="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800"></p>
      <div><label for="admin-email" class="block text-xs font-bold uppercase text-[#123C32] mb-1.5">Administrator Email</label><input id="admin-email" type="email" required value="admin@scavexuplift.org" autocomplete="username" class="field-control" /></div>
      <div><label for="admin-password" class="block text-xs font-bold uppercase text-[#123C32] mb-1.5">Password</label><input id="admin-password" type="password" required autocomplete="current-password" class="field-control" /></div>
      <button type="submit" class="w-full min-h-[48px] rounded-lg bg-[#123C32] text-white font-bold text-xs uppercase hover:bg-[#087D58]">Sign In to Dashboard</button>
    </form>
    <div class="pt-3 border-t border-[#123C32]/10 text-center"><a href="/" class="text-xs text-[#087D58] hover:underline font-semibold">&larr; Return to Public Foundation Website</a></div>
  </div>
</div>

<div id="admin-dashboard-screen" hidden class="min-h-screen bg-[#F8F7F2] text-[#252B29]">
  <header class="bg-white text-[#123C32] border-b border-[#123C32]/12 shadow-2xs">
    <div class="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
      <div class="flex items-center gap-4"><img src="/images/scavex-logo.webp" alt="Scavex Logo" class="h-8 w-auto" /><span class="px-2.5 py-1 rounded-full bg-[#EAF0E9] text-[11px] font-bold uppercase text-[#087D58]">Admin Portal</span></div>
      <div class="flex items-center gap-4 text-xs"><span id="admin-user-email" class="hidden md:inline text-[#252B29]/75"></span><a href="/" class="text-[#087D58] font-semibold hover:underline">Public Site</a><button type="button" id="admin-logout-btn" class="px-3 py-1.5 rounded-lg bg-[#F8F7F2] border border-[#123C32]/15 font-semibold">Sign Out</button></div>
    </div>
  </header>
  <div class="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-8 py-8 space-y-8">
    <nav aria-label="Admin Sections" class="flex flex-wrap gap-2">
      <button type="button" data-admin-tab="overview" class="min-h-[44px] px-4 py-2 rounded-lg text-xs font-bold uppercase bg-[#123C32] text-white">Overview &amp; Audit</button>
      <button type="button" data-admin-tab="donations" class="min-h-[44px] px-4 py-2 rounded-lg text-xs font-bold uppercase bg-white text-[#123C32] border border-[#123C32]/15">Donations &amp; Receipts</button>
      <button type="button" data-admin-tab="volunteers" class="min-h-[44px] px-4 py-2 rounded-lg text-xs font-bold uppercase bg-white text-[#123C32] border border-[#123C32]/15">Volunteers</button>
      <button type="button" data-admin-tab="enquiries" class="min-h-[44px] px-4 py-2 rounded-lg text-xs font-bold uppercase bg-white text-[#123C32] border border-[#123C32]/15">Enquiries</button>
      <button type="button" data-admin-tab="gallery" class="min-h-[44px] px-4 py-2 rounded-lg text-xs font-bold uppercase bg-white text-[#123C32] border border-[#123C32]/15">Gallery Media</button>
    </nav>

    <div data-admin-panel="overview" class="space-y-8">
      <div class="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div class="p-5 rounded-xl bg-white border border-[#123C32]/12"><p class="text-xs font-bold uppercase text-[#087D58]">Verified Donations</p><p id="ov-total-inr" class="font-display font-bold text-2xl text-[#123C32] mt-1">&#8377;0</p><p id="ov-paid-count" class="text-xs text-[#252B29]/65 mt-1"></p></div>
        <div class="p-5 rounded-xl bg-white border border-[#123C32]/12"><p class="text-xs font-bold uppercase text-amber-700">Pending / Created</p><p id="ov-pending" class="font-display font-bold text-2xl text-[#123C32] mt-1">0</p></div>
        <div class="p-5 rounded-xl bg-white border border-[#123C32]/12"><p class="text-xs font-bold uppercase text-[#123C32]/70">Volunteers</p><p id="ov-volunteers" class="font-display font-bold text-2xl text-[#123C32] mt-1">0</p></div>
        <div class="p-5 rounded-xl bg-white border border-[#123C32]/12"><p class="text-xs font-bold uppercase text-[#123C32]/70">Enquiries</p><p id="ov-enquiries" class="font-display font-bold text-2xl text-[#123C32] mt-1">0</p></div>
        <div class="p-5 rounded-xl bg-white border border-[#123C32]/12"><p class="text-xs font-bold uppercase text-[#123C32]/70">Published Media</p><p id="ov-gallery" class="font-display font-bold text-2xl text-[#123C32] mt-1">0</p></div>
      </div>
      <div class="grid lg:grid-cols-2 gap-6">
        <div class="rounded-xl bg-white border border-[#123C32]/12 p-6 space-y-4"><h2 class="font-display font-bold text-lg text-[#123C32]">Recent Transactions</h2><div class="overflow-x-auto"><table class="w-full text-xs text-left"><tbody id="ov-recent-donations"></tbody></table></div></div>
        <div class="rounded-xl bg-white border border-[#123C32]/12 p-6 space-y-4"><h2 class="font-display font-bold text-lg text-[#123C32]">Audit Log</h2><ul id="ov-audit-logs" class="space-y-2.5 max-h-80 overflow-y-auto text-xs"></ul></div>
      </div>
    </div>

    <div data-admin-panel="donations" hidden class="space-y-6">
      <div class="flex flex-wrap justify-between gap-4"><div><h2 class="font-display font-bold text-2xl text-[#123C32]">Donation Records</h2><p class="text-sm">Filtered Verified Total: <strong id="don-filtered-total" class="text-[#087D58]">&#8377;0</strong></p></div><a id="don-export-csv" href="/api/admin/donations/export" class="px-4 py-2 rounded-lg bg-[#087D58] text-white text-xs font-bold uppercase">Export CSV</a></div>
      <div class="rounded-xl bg-white p-4 border border-[#123C32]/12 grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <input id="don-filter-search" type="search" placeholder="Search donor, receipt, ID..." class="field-control text-sm" />
        <select id="don-filter-status" class="field-control text-sm"><option value="all">All Statuses</option><option value="paid">Paid</option><option value="pending">Pending</option><option value="created">Created</option><option value="failed">Failed</option><option value="cancelled">Cancelled</option></select>
        <select id="don-filter-purpose" class="field-control text-sm"><option value="all">All Categories</option>${DONATION_CATEGORIES.map((c) => `<option value="${esc(c.title)}">${esc(c.title)}</option>`).join("")}</select>
        <input id="don-filter-from" type="date" class="field-control text-sm" />
        <input id="don-filter-to" type="date" class="field-control text-sm" />
      </div>
      <div class="rounded-xl bg-white border border-[#123C32]/12 overflow-x-auto"><table class="w-full text-xs text-left"><thead class="bg-[#123C32] text-white uppercase"><tr><th class="p-3.5">Ref</th><th class="p-3.5">Donor</th><th class="p-3.5">Purpose</th><th class="p-3.5">Amount</th><th class="p-3.5">Razorpay IDs</th><th class="p-3.5">Status</th><th class="p-3.5">PDF</th></tr></thead><tbody id="don-table-body"></tbody></table></div>
    </div>

    <div data-admin-panel="volunteers" hidden class="space-y-6">
      <div class="flex justify-between"><h2 class="font-display font-bold text-2xl text-[#123C32]">Volunteer Applications</h2><a href="/api/admin/volunteers?format=csv" class="px-4 py-2 rounded-lg bg-[#087D58] text-white text-xs font-bold uppercase">Export CSV</a></div>
      <div class="rounded-xl bg-white p-4 border border-[#123C32]/12 grid sm:grid-cols-2 gap-3"><input id="vol-filter-search" type="search" placeholder="Search applicants..." class="field-control text-sm" /><select id="vol-filter-status" class="field-control text-sm"><option value="all">All Statuses</option><option value="Pending Review">Pending Review</option><option value="Under Review">Under Review</option><option value="Shortlisted">Shortlisted</option><option value="Archived">Archived</option></select></div>
      <div id="vol-list" class="space-y-4"></div>
    </div>

    <div data-admin-panel="enquiries" hidden class="space-y-6">
      <h2 class="font-display font-bold text-2xl text-[#123C32]">Contact Enquiries</h2>
      <div class="rounded-xl bg-white p-4 border border-[#123C32]/12 grid sm:grid-cols-2 gap-3"><select id="enq-filter-cat" class="field-control text-sm"><option value="all">All Categories</option>${ENQUIRY_CATEGORIES.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("")}</select><select id="enq-filter-status" class="field-control text-sm"><option value="all">All Statuses</option><option value="Open">Open</option><option value="In Progress">In Progress</option><option value="Resolved">Resolved</option><option value="Archived">Archived</option></select></div>
      <div id="enq-list" class="space-y-4"></div>
    </div>

    <div data-admin-panel="gallery" hidden class="space-y-8">
      <h2 class="font-display font-bold text-2xl text-[#123C32]">Gallery Media Management</h2>
      <form id="adm-gal-form" class="rounded-xl bg-white border border-[#123C32]/12 p-6 space-y-4">
        <p id="gal-status-msg" hidden class="text-xs font-semibold text-[#087D58] bg-[#EAF0E9] p-3 rounded-lg"></p>
        <div class="grid sm:grid-cols-2 gap-4">
          <input id="gal-title" type="text" required placeholder="Title *" class="field-control text-sm" />
          <select id="gal-cat" class="field-control text-sm">${GALLERY_CATEGORIES.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("")}</select>
          <input id="gal-caption" type="text" required placeholder="Descriptive Caption *" class="sm:col-span-2 field-control text-sm" />
          <input id="gal-file" type="file" accept="image/jpeg,image/png,image/webp,image/avif,video/mp4,video/webm" class="field-control text-xs py-2.5" />
          <input id="gal-url" type="url" placeholder="Or Hosted Media URL" class="field-control text-sm" />
        </div>
        <label class="flex items-center gap-2 text-sm"><input id="gal-pub" type="checkbox" checked class="w-4 h-4 accent-[#087D58]" /><span>Publish immediately</span></label>
        <button type="submit" class="min-h-[46px] px-6 py-2.5 rounded-lg bg-[#123C32] text-white text-xs font-bold uppercase">Save Media Item</button>
      </form>
      <div id="adm-gal-grid" class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"></div>
    </div>
  </div>
</div>`;

writePageFiles("admin", wrapPage({
    title: "Administrative Portal",
    description: "Internal Administrative Portal for Scavex Uplift India Foundation.",
    pathUrl: "/admin",
    activeNav: "/admin",
    bodyHtml: adminBody,
    scripts: ["/js/admin.js"],
    noIndex: true,
    includeChrome: false,
  })
);

console.log("Successfully generated all 9 clean HTML5 pages in public/*.html");

// =============================================================================
// LLMO (Large Language Model Optimization): /llms.txt & /llms-full.txt
// =============================================================================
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
console.log("Generated public/llms.txt and public/llms-full.txt");

// =============================================================================
// SEPARATE XML SITEMAPS: sitemap-pages.xml, sitemap-images.xml, sitemap-services.xml, sitemap-index.xml
// =============================================================================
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

fs.writeFileSync(path.join(OUT_DIR, "sitemap-pages.xml"), sitemapPagesXml, "utf8");
fs.writeFileSync(path.join(OUT_DIR, "sitemap-images.xml"), sitemapImagesXml, "utf8");
fs.writeFileSync(path.join(OUT_DIR, "sitemap-services.xml"), sitemapServicesXml, "utf8");
fs.writeFileSync(path.join(OUT_DIR, "sitemap-index.xml"), sitemapIndexXml, "utf8");

// Primary public/sitemap.xml (full urlset with Google Image tags for immediate Search Console indexing)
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
fs.writeFileSync(path.join(OUT_DIR, "sitemap.xml"), sitemapMainXml, "utf8");

// Static public/robots.txt so both static hosting (public/) and Next.js serve /robots.txt with 200 OK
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
fs.writeFileSync(path.join(OUT_DIR, "robots.txt"), robotsTxt, "utf8");
console.log("Generated public/sitemap.xml, public/robots.txt, and separate XML sitemaps");
