import type { Metadata } from "next";
import Link from "next/link";
import {
  All87ObjectivesExplorer,
  CharterMatrix,
  MandateScopeChart,
  SynergyWheel,
} from "@/components/InteractiveExplorers";
import JsonLd from "@/components/JsonLd";
import { HeadingBox } from "@/components/PageHelpers";
import {
  CHARITABLE_FOCUS_AREAS,
  CHARITY_CATEGORIES,
  REPRESENTATIVE_IMAGES,
  SITE_META,
} from "@/data/foundation";
import { buildPageJsonLd, buildPageMetadata, type FaqEntry } from "@/lib/seo";

const HOME_DESC =
  "SCAVEX UPLIFT INDIA FOUNDATION is committed to advancing education, social welfare, environmental sustainability, community development, and public awareness.";

const HOME_FAQS: FaqEntry[] = [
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
];

export const metadata: Metadata = buildPageMetadata({
  title: "Home",
  description: HOME_DESC,
  path: "/",
  keywords: [
    "Uplift India",
    "Scavex Foundation",
    "Udumalpet enterprise mentoring",
    "Tirupur welfare outreach",
    "Coimbatore NGO",
    "state and central scheme paperwork help",
    "private community unit",
  ],
});

const RAZORPAY_ME_URL = "https://razorpay.me/@scavexupliftindiafoundation";

export default function HomePage() {
  const totalCats = CHARITY_CATEGORIES.length;
  const totalSubs = CHARITY_CATEGORIES.reduce((s, c) => s + c.subcategories.length, 0);

  const jsonLd = buildPageJsonLd({
    title: "Home",
    description: HOME_DESC,
    path: "/",
    pageType: "WebPage",
    faqs: HOME_FAQS,
    includeFocusList: true,
  });

  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="relative pt-24 pb-14 sm:pt-32 sm:pb-22 light-mesh-hero overflow-hidden border-b border-[#123C32]/10">
        <div
          aria-hidden="true"
          className="absolute inset-0 light-institutional-grid opacity-75 pointer-events-none"
        />
        <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="rounded-2xl bg-white/95 border border-[#123C32]/12 border-l-4 border-l-[#087D58] px-5 py-4 sm:px-6 sm:py-5 shadow-[0_10px_30px_rgba(18,60,50,0.05)] inline-flex flex-col items-center text-center sm:items-start sm:text-left w-full sm:w-auto">
                <img
                  src="/images/scavex-logo.webp"
                  alt="Scavex Uplift India Foundation Official Logo"
                  width={1560}
                  height={463}
                  fetchPriority="high"
                  className="h-11 sm:h-13 w-auto object-contain"
                />
                <p className="font-brand mt-1.5 text-[10px] sm:text-xs font-bold uppercase text-[#123C32] tracking-[0.08em] sm:tracking-[0.14em] leading-tight">
                  SCAVEX UPLIFT INDIA FOUNDATION
                </p>
                <p className="font-editorial italic text-lg sm:text-xl font-semibold text-[#087D58] mt-0.5 leading-tight">
                  {SITE_META.tagline}
                </p>
              </div>

              <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] text-[#123C32] leading-[1.13] tracking-tight">
                Scavex Uplift India Foundation:{" "}
                <span className="text-[#087D58]">Uplift India</span> in Udumalpet, Tirupur &amp;
                Coimbatore
              </h1>
              <div className="space-y-3 text-[15px] sm:text-[17px] text-[#252B29]/85 leading-relaxed">
                <p>
                  <span className="font-brand text-[0.82em] text-[#123C32]">
                    SCAVEX UPLIFT INDIA FOUNDATION
                  </span>{" "}
                  (<strong>Uplift India</strong> / <strong>Scavex Foundation</strong>) is a private,
                  non-government community outreach unit based in Erippalayam, Udumalpet (642126),
                  serving Tirupur, Coimbatore, Pollachi, and Tamil Nadu with local enterprise
                  mentoring, welfare drives, and state/central scheme paperwork checklists.
                </p>
                <p className="text-[#123C32] font-medium">
                  We are an independent social initiative — never a state or central government
                  agency — dedicated to honest awareness, skill building, sustainability, and
                  community empowerment.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                <Link
                  href="/funds-and-donations"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 sm:px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-xs sm:text-sm tracking-[0.06em] sm:tracking-[0.08em] uppercase hover:opacity-95 shadow-md text-center"
                >
                  SUPPORT OUR MISSION &rarr;
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 sm:px-7 py-3.5 rounded-xl bg-white border-2 border-[#C6A052] text-[#123C32] font-bold text-xs sm:text-sm tracking-[0.06em] sm:tracking-[0.08em] uppercase hover:bg-[#FAF6EC] shadow-sm text-center"
                >
                  EXPLORE OUR MANDATE &nearr;
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <a
                  href={RAZORPAY_ME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl bg-white/90 border border-[#123C32]/12 hover:border-[#087D58] transition-all flex sm:block items-center justify-between gap-2"
                >
                  <p className="font-display font-bold text-xs sm:text-sm text-[#123C32]">
                    For Donors &rarr;
                  </p>
                  <p className="text-[11px] text-[#252B29]/75 sm:mt-0.5">Direct Razorpay Portal</p>
                </a>
                <Link
                  href="/join-with-us"
                  className="p-3.5 rounded-xl bg-white/90 border border-[#123C32]/12 hover:border-[#087D58] transition-all flex sm:block items-center justify-between gap-2"
                >
                  <p className="font-display font-bold text-xs sm:text-sm text-[#123C32]">
                    For Volunteers &rarr;
                  </p>
                  <p className="text-[11px] text-[#252B29]/75 sm:mt-0.5">6 Participation Paths</p>
                </Link>
                <Link
                  href="/charity-services"
                  className="p-3.5 rounded-xl bg-white/90 border border-[#123C32]/12 hover:border-[#087D58] transition-all flex sm:block items-center justify-between gap-2"
                >
                  <p className="font-display font-bold text-xs sm:text-sm text-[#123C32]">
                    Service Charter &rarr;
                  </p>
                  <p className="text-[11px] text-[#252B29]/75 sm:mt-0.5">
                    {totalCats} Categories &bull; {totalSubs} Areas
                  </p>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-12 gap-3.5">
                <figure className="col-span-12 rounded-3xl overflow-hidden bg-white p-2 border border-[#123C32]/12 shadow-lg">
                  <div className="relative rounded-2xl overflow-hidden h-[220px] sm:h-[300px]">
                    <img
                      src={REPRESENTATIVE_IMAGES.heroCommunity.src}
                      alt={REPRESENTATIVE_IMAGES.heroCommunity.alt}
                      fetchPriority="high"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="px-3 pt-2.5 pb-1 text-[11px] text-[#252B29]/70 flex flex-wrap items-center justify-between gap-2">
                    <span>{REPRESENTATIVE_IMAGES.heroCommunity.caption}</span>
                    <span className="font-bold text-[#087D58] shrink-0">Representative Visual</span>
                  </figcaption>
                </figure>
                <div className="col-span-6 rounded-2xl overflow-hidden bg-white p-1.5 border border-[#123C32]/10 shadow-sm">
                  <div className="relative rounded-xl overflow-hidden h-24 sm:h-36">
                    <img
                      src={REPRESENTATIVE_IMAGES.educationSkills.src}
                      alt={REPRESENTATIVE_IMAGES.educationSkills.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="col-span-6 rounded-2xl overflow-hidden bg-white p-1.5 border border-[#123C32]/10 shadow-sm">
                  <div className="relative rounded-xl overflow-hidden h-24 sm:h-36">
                    <img
                      src={REPRESENTATIVE_IMAGES.womenWelfare.src}
                      alt={REPRESENTATIVE_IMAGES.womenWelfare.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="rounded-2xl bg-white/90 border border-[#123C32]/10 p-4 sm:px-5 sm:py-4 shadow-2xs flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
              <span className="font-display font-extrabold text-2xl sm:text-3xl text-[#087D58]">
                07
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[#123C32] leading-snug">
                Institutional Objective Pillars
              </span>
            </div>
            <div className="rounded-2xl bg-white/90 border border-[#123C32]/10 p-4 sm:px-5 sm:py-4 shadow-2xs flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
              <span className="font-display font-extrabold text-2xl sm:text-3xl text-[#087D58]">
                {totalCats}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[#123C32] leading-snug">
                Charity Service Categories
              </span>
            </div>
            <div className="rounded-2xl bg-white/90 border border-[#123C32]/10 p-4 sm:px-5 sm:py-4 shadow-2xs flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
              <span className="font-display font-extrabold text-2xl sm:text-3xl text-[#087D58]">
                {totalSubs}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[#123C32] leading-snug">
                Stated Focus Initiatives
              </span>
            </div>
            <div className="rounded-2xl bg-white/90 border border-[#123C32]/10 p-4 sm:px-5 sm:py-4 shadow-2xs flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
              <span className="font-display font-extrabold text-2xl sm:text-3xl text-[#087D58]">
                24h
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[#123C32] leading-snug">
                Official Invoice / Receipt Delivery
              </span>
            </div>
          </div>

          <div className="mt-8 rounded-2xl bg-white/95 border border-[#C6A052]/40 p-5 sm:p-6 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-0.5">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#087D58]">
                  Quick Visitor Guide
                </span>
                <h2 className="font-display font-bold text-base sm:text-lg text-[#123C32]">
                  How to Navigate &amp; Engage With the Foundation
                </h2>
              </div>
              <ol className="grid sm:grid-cols-3 gap-3 flex-1 max-w-3xl text-xs">
                <li>
                  <a
                    href="#core-objectives"
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F8F7F2] hover:bg-[#EAF0E9] border border-[#123C32]/10 transition-colors"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#123C32] text-[#E9D8AE] font-mono font-bold flex items-center justify-center shrink-0">
                      1
                    </span>
                    <span>
                      <strong className="block text-[#123C32]">Explore 7 Pillars</strong>
                      <span className="text-[#252B29]/75">See what we work for below</span>
                    </span>
                  </a>
                </li>
                <li>
                  <Link
                    href="/charity-services"
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F8F7F2] hover:bg-[#EAF0E9] border border-[#123C32]/10 transition-colors"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#123C32] text-[#E9D8AE] font-mono font-bold flex items-center justify-center shrink-0">
                      2
                    </span>
                    <span>
                      <strong className="block text-[#123C32]">Browse {totalCats} Categories</strong>
                      <span className="text-[#252B29]/75">Search all {totalSubs} initiatives</span>
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/funds-and-donations"
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F8F7F2] hover:bg-[#EAF0E9] border border-[#123C32]/10 transition-colors"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#087D58] text-white font-mono font-bold flex items-center justify-center shrink-0">
                      3
                    </span>
                    <span>
                      <strong className="block text-[#123C32]">Donate With Confidence</strong>
                      <span className="text-[#252B29]/75">Razorpay + 24h official invoice</span>
                    </span>
                  </Link>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F8F7F2] border-b border-[#123C32]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
          <HeadingBox
            eyebrow="Institutional Introduction"
            title="A Commitment to People, Progress and Social Responsibility"
            accent="emerald"
          />
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="font-editorial italic text-2xl sm:text-3xl text-[#123C32] border-l-2 border-[#C6A052] pl-5 leading-snug">
                Uniting education, civic empowerment, ecological stewardship, community welfare,
                heritage preservation, and sports development under one non-profit mandate.
              </p>
              <div className="space-y-4 text-[#252B29]/90 text-base sm:text-[17px] leading-relaxed">
                <p>
                  <span className="font-brand text-[0.82em] text-[#123C32]">
                    SCAVEX UPLIFT INDIA FOUNDATION
                  </span>{" "}
                  is established with a broad vision of supporting social development and public
                  welfare through education, awareness, community participation, environmental
                  sustainability and cultural preservation.
                </p>
                <p>
                  The foundation&apos;s objectives bring together multiple areas of public
                  interest, including educational development, employability, entrepreneurship,
                  agriculture, environmental conservation, healthcare awareness, women&apos;s
                  welfare, sports development, civic empowerment and traditional knowledge.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2.5 min-h-[48px] px-6 py-3 rounded-xl bg-[#123C32] text-white font-semibold text-sm hover:bg-[#087D58] shadow-sm"
                >
                  Explore Institutional Profile &rarr;
                </Link>
                <Link
                  href="/charity-services"
                  className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-white border border-[#123C32]/20 text-[#123C32] font-semibold text-sm hover:bg-[#EAF0E9]"
                >
                  Search {totalSubs} Objectives
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <figure className="rounded-3xl overflow-hidden bg-white p-2.5 border border-[#123C32]/12 shadow-lg">
                <div className="relative rounded-2xl overflow-hidden h-[280px] sm:h-[380px]">
                  <img
                    src={REPRESENTATIVE_IMAGES.aboutVision.src}
                    alt={REPRESENTATIVE_IMAGES.aboutVision.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-3 pt-3 pb-1 text-xs text-[#252B29]/70">
                  {REPRESENTATIVE_IMAGES.aboutVision.caption}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section id="core-objectives" className="py-16 sm:py-24 bg-white light-institutional-grid scroll-mt-24">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
          <HeadingBox
            eyebrow="Our Core Objectives"
            title="A Broad Vision for a Better Society"
            description="Inspect each of our seven institutional objective pillars interactively alongside real visual context and direct action paths."
            accent="gold"
          />
          <SynergyWheel />
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F8F7F2] border-y border-[#123C32]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
          <HeadingBox
            eyebrow="Official Charter Objects & Activities"
            title="Structured Activities Across Clauses 01–04"
            description="All four official foundation charter clauses arranged into scannable modules with step-by-step navigation."
            align="center"
            accent="forest"
          />
          <CharterMatrix />
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white border-b border-[#123C32]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="flex-1">
              <HeadingBox
                eyebrow="Thematic Visual Highlights"
                title="Working Across Multiple Areas of Social Development"
                accent="emerald"
              />
            </div>
            <Link
              href="/gallery"
              className="w-full md:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-[#F8F7F2] border border-[#123C32]/15 text-xs font-bold uppercase tracking-wider text-[#123C32] hover:bg-[#EAF0E9] shrink-0 shadow-2xs"
            >
              Open Masonry Gallery &nearr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
            {CHARITABLE_FOCUS_AREAS.slice(0, 2).map((area, aIdx) => (
              <Link
                key={area.title}
                href={area.href}
                className="md:col-span-2 lg:col-span-6 group rounded-3xl overflow-hidden bg-white border border-[#123C32]/14 shadow-sm hover:shadow-lg transition-all flex flex-col sm:grid sm:grid-cols-12"
              >
                <div className="relative h-48 sm:h-full sm:min-h-[230px] sm:col-span-5 overflow-hidden bg-[#EAF0E9]">
                  <img
                    src={area.image.src}
                    alt={area.image.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-[#087D58] text-[10px] font-bold uppercase tracking-wider border border-[#087D58]/25 shadow-2xs sm:hidden">
                    Featured 0{aIdx + 1}
                  </span>
                </div>
                <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-4 border-t sm:border-t-0 sm:border-l border-[#123C32]/10">
                  <div className="space-y-2.5">
                    <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-[10px] font-bold uppercase tracking-wider border border-[#087D58]/20">
                      Featured Theme
                    </span>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-[#123C32] group-hover:text-[#087D58] leading-snug">
                      {area.title}
                    </h3>
                    <p className="text-sm text-[#252B29]/80 leading-relaxed">{area.note}</p>
                  </div>
                  <div className="pt-3 border-t border-[#123C32]/10 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#087D58]">
                    <span>Explore Initiatives</span>
                    <span aria-hidden="true">&rarr;</span>
                  </div>
                </div>
              </Link>
            ))}

            {CHARITABLE_FOCUS_AREAS.slice(2).map((area, aIdx) => (
              <Link
                key={area.title}
                href={area.href}
                className="md:col-span-1 lg:col-span-4 group rounded-3xl p-5 sm:p-6 bg-[#F8F7F2]/65 hover:bg-white border border-[#123C32]/14 border-t-4 border-t-[#087D58] shadow-2xs hover:border-[#C6A052] hover:shadow-md transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl overflow-hidden bg-[#EAF0E9] border border-[#123C32]/10 shrink-0">
                      <img
                        src={area.image.src}
                        alt={area.image.alt}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-white border border-[#C6A052]/40 font-mono text-[10px] font-bold text-[#8B6821]">
                        AREA 0{aIdx + 3}
                      </span>
                      <h3 className="font-display font-bold text-base sm:text-lg text-[#123C32] group-hover:text-[#087D58] leading-snug">
                        {area.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-[#252B29]/80 leading-relaxed">
                    {area.note}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#123C32]/10 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#087D58]">
                  <span>Explore Focus Area</span>
                  <span aria-hidden="true">&rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="all-87-objectives" className="py-16 sm:py-24 bg-[#F8F7F2] border-b border-[#123C32]/10 scroll-mt-24">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
          <HeadingBox
            eyebrow={`Complete Directory • ${totalSubs} Initiatives`}
            title={`All ${totalSubs} Foundation Objectives Highlighted`}
            description={`Every single charitable initiative defined across our ${totalCats} service categories presented in individually numbered, high-contrast cards for effortless mobile & desktop browsing.`}
            accent="gold"
          />
          <All87ObjectivesExplorer />
        </div>
      </section>

      <section className="py-16 sm:py-24 light-sage-wash border-b border-[#123C32]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
          <HeadingBox
            eyebrow="Data & Scope Visualization"
            title="Directory Scope Across 11 Service Categories"
            description="Compare how our stated focus initiatives distribute across categories using Bar, Ring, or Table views."
            accent="emerald"
          />
          <MandateScopeChart />
        </div>
      </section>

      <section id="udumalpet-outreach" className="py-16 sm:py-24 bg-[#F8F7F2] border-b border-[#123C32]/10 scroll-mt-24">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-12">
          <HeadingBox
            eyebrow="Udumalpet • Tirupur • Coimbatore • Tamil Nadu"
            title="Enterprise Mentoring, Welfare Outreach & Scheme Paperwork Desk"
            description="Operating Monday to Friday (08:00 AM – 05:00 PM IST) from Erippalayam, Udumalpet 642126, Scavex Foundation (Uplift India) equips founders, MSMEs, SHGs, farmers, women, youth, and families with practical guidance — strictly as a private, non-government community unit."
            accent="emerald"
          />
          <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
            <article className="rounded-3xl bg-white border border-[#123C32]/14 p-6 sm:p-8 space-y-4 shadow-sm">
              <span className="inline-block px-3 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-xs font-bold uppercase tracking-wider">
                01 &bull; Enterprise Training
              </span>
              <h3 className="font-display font-bold text-xl text-[#123C32]">
                Local Enterprise, MSME, SHG &amp; FPO Mentoring
              </h3>
              <p className="text-sm text-[#252B29]/85 leading-relaxed">
                Practical coaching for first-time founders, artisans, weavers, dairy and millet
                units, coconut FPOs, and home micro-enterprises across Udumalpet, Pollachi, Tirupur,
                Coimbatore, Dharapuram, and Palani. Sessions cover business idea validation,
                bookkeeping ledgers, cashflow, pricing, packaging, Udyam, FSSAI, GST basics, GeM,
                and ONDC readiness, plus DPR and CMA orientation.
              </p>
            </article>
            <article className="rounded-3xl bg-white border border-[#123C32]/14 p-6 sm:p-8 space-y-4 shadow-sm">
              <span className="inline-block px-3 py-1 rounded-full bg-[#FAF6EC] border border-[#C6A052]/40 text-[#8B6821] text-xs font-bold uppercase tracking-wider">
                02 &bull; Welfare &amp; Skills Drives
              </span>
              <h3 className="font-display font-bold text-xl text-[#123C32]">
                Community Welfare, Health, Skills &amp; Ecology
              </h3>
              <p className="text-sm text-[#252B29]/85 leading-relaxed">
                Grassroots outreach covering youth spoken English, computer and AI literacy
                workshops, school notebook and cycle support, preventive eye/dental/anemia/BP
                screening camps, morning yoga circles, village cricket coaching, Silambam heritage
                drives, native sapling planting, tank desilting, rainwater recharge, and
                waste-sorting awareness.
              </p>
            </article>
            <article className="rounded-3xl bg-white border border-[#123C32]/14 p-6 sm:p-8 space-y-4 shadow-sm">
              <span className="inline-block px-3 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-xs font-bold uppercase tracking-wider">
                03 &bull; Paperwork Checklists
              </span>
              <h3 className="font-display font-bold text-xl text-[#123C32]">
                State &amp; Central Scheme Paperwork Guidance
              </h3>
              <p className="text-sm text-[#252B29]/85 leading-relaxed">
                Zero-fee eligibility screening and plain-language document checklists (Aadhaar, PAN,
                ration smartcard, income/community/nativity certificates, patta/chitta, NPCI/DBT
                linking, e-Sevai preparation) for PMEGP, NEEDS, UYEGP, Mudra, PM-KISAN, e-Shram,
                Ayushman/CMCHIS, Pudhumai Penn, UDID, and senior/widow pensions — alongside 1930
                cyber-fraud safety literacy.
              </p>
            </article>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 rounded-3xl bg-white border border-[#123C32]/14 p-6 sm:p-8 space-y-4 shadow-sm">
              <h3 className="font-display font-bold text-xl text-[#123C32] border-l-4 border-[#087D58] pl-3">
                Kongu Belt &amp; Tamil Nadu Regional Coverage
              </h3>
              <p className="text-sm text-[#252B29]/85 leading-relaxed">
                Headquartered at{" "}
                <strong>1/272 B, Vijaya Nagar, Erippalayam, Udumalpet 642126</strong> (Tirupur
                District), our community workshops and scheme-literacy camps reach Madathukulam,
                Gudimangalam, Kaniyur, Komaralingam, Dhali, Bodipatti, Poolankinar, Pollachi,
                Anamalai, Valparai, Coimbatore, Sulur, Palladam, Avinashi, Kangeyam, Dharapuram,
                Palani, Erode, Karur, Salem, Dindigul, Madurai, Trichy, and Chennai.
              </p>
              <div className="flex flex-wrap gap-2 pt-1 text-xs font-semibold text-[#123C32]">
                <span className="px-3 py-1.5 rounded-lg bg-[#EAF0E9] border border-[#087D58]/20">
                  Udumalpet &bull; 642126
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-[#EAF0E9] border border-[#087D58]/20">
                  Tirupur District
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-[#EAF0E9] border border-[#087D58]/20">
                  Coimbatore &amp; Pollachi
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-[#EAF0E9] border border-[#087D58]/20">
                  Dharapuram &amp; Palani
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-[#FAF6EC] border border-[#C6A052]/40">
                  Mon–Fri &bull; 08:00–17:00 IST
                </span>
              </div>
            </div>
            <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#FAF6EC] via-white to-[#EAF0E9]/70 border border-[#C6A052]/45 p-6 sm:p-8 space-y-3 shadow-sm">
              <span className="inline-block px-3 py-1 rounded-full bg-white border border-[#C6A052]/40 text-[#8B6821] text-xs font-bold uppercase tracking-wider">
                Private Community Unit Disclosure
              </span>
              <h3 className="font-display font-bold text-xl text-[#123C32]">
                Independent Non-Government Status
              </h3>
              <p className="text-sm text-[#252B29]/85 leading-relaxed">
                <strong>Scavex Uplift India Foundation (Uplift India)</strong> is a private
                non-profit unit founded by{" "}
                <a
                  href="https://www.senthilbalajip.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-semibold text-[#087D58]"
                >
                  P. Senthilbalaji
                </a>{" "}
                — <strong>never a state or central government body</strong>. We do not approve or
                guarantee grants, subsidies, or loans. Paid commercial services on{" "}
                <a
                  href="https://www.scavex.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-semibold text-[#087D58]"
                >
                  Scavex
                </a>{" "}
                and{" "}
                <a
                  href="https://www.josiyar.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-semibold text-[#087D58]"
                >
                  Josiyar.in
                </a>{" "}
                are strictly separate from our community outreach.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F8F7F2] border-b border-[#123C32]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-12">
          <HeadingBox
            eyebrow="Support Our Mission"
            title="Pay With Confidence via Verified Razorpay"
            description="Every voluntary contribution is processed directly through Razorpay's encrypted gateway (@scavexupliftindiafoundation), and you will receive your official receipt / invoice within 24 hours."
            align="center"
            accent="gold"
          />
          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 rounded-3xl bg-white border border-[#C6A052]/45 shadow-[0_18px_50px_rgba(18,60,50,0.08)] p-6 sm:p-9 flex flex-col justify-between space-y-6 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#087D58] via-[#C6A052] to-[#123C32]"
              />
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3.5 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-xs font-bold uppercase tracking-wider">
                    Direct Verified Razorpay Link
                  </span>
                  <span className="text-xs font-semibold text-[#123C32]/75">
                    UPI &bull; Cards &bull; NetBanking
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#123C32]">
                  Empower Our Charitable Mission Today
                </h3>
                <p className="text-sm sm:text-base text-[#252B29]/85 leading-relaxed">
                  Support education, skill development, sustainability, agriculture, healthcare
                  awareness, women&apos;s welfare, cultural preservation, and sports development.
                  Contribute any voluntary amount safely without worry.
                </p>
                <div className="rounded-2xl bg-[#EAF0E9]/85 border border-[#087D58]/25 p-4 sm:p-5 flex items-start gap-3">
                  <span
                    className="w-7 h-7 rounded-full bg-[#123C32] text-[#E9D8AE] font-bold text-sm flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    &#10003;
                  </span>
                  <p className="text-sm text-[#123C32] leading-relaxed">
                    <strong>Pay With Confidence:</strong> Transactions run on Razorpay&apos;s
                    official SSL-encrypted checkout (
                    <span className="font-mono text-xs">@scavexupliftindiafoundation</span>), and
                    you will receive your official donation receipt / invoice within{" "}
                    <strong>24 hours</strong>.
                  </p>
                </div>
              </div>
              <div className="pt-4 border-t border-[#123C32]/10 flex flex-col sm:flex-row sm:items-center gap-3.5">
                <a
                  href={RAZORPAY_ME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2.5 min-h-[54px] px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-md hover:opacity-95 text-center"
                >
                  CLICK HERE TO DONATE US &rarr;
                </a>
                <Link
                  href="/funds-and-donations"
                  className="inline-flex items-center justify-center min-h-[54px] px-6 py-3.5 rounded-xl bg-white border-2 border-[#C6A052] text-[#123C32] font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#FAF6EC] text-center"
                >
                  View Focus Areas
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#F8F7F2] via-white to-[#FAF6EC] border border-[#123C32]/12 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-white border border-[#C6A052]/40 text-[#8B6821] text-[11px] font-bold uppercase tracking-wider">
                  Why Donors Trust This Process
                </span>
                <h4 className="font-display font-bold text-xl text-[#123C32]">
                  Simple, Secure &amp; Accountable
                </h4>
                <ul className="space-y-3 text-xs sm:text-sm text-[#252B29]/85">
                  <li className="p-3.5 rounded-xl bg-white border border-[#123C32]/10">
                    <strong className="text-[#123C32] block">1. Direct Official Gateway</strong>
                    <span>
                      Payments go straight to{" "}
                      <span className="font-mono text-[#087D58]">
                        razorpay.me/@scavexupliftindiafoundation
                      </span>
                      .
                    </span>
                  </li>
                  <li className="p-3.5 rounded-xl bg-white border border-[#123C32]/10">
                    <strong className="text-[#123C32] block">2. Instant Razorpay Confirmation</strong>
                    <span>Razorpay sends an immediate payment acknowledgement upon completion.</span>
                  </li>
                  <li className="p-3.5 rounded-xl bg-white border border-[#123C32]/10">
                    <strong className="text-[#123C32] block">
                      3. Official Invoice Within 24 Hours
                    </strong>
                    <span>
                      Our foundation desk issues your official donation receipt / invoice within 24
                      hours.
                    </span>
                  </li>
                  <li className="p-3.5 rounded-xl bg-white border border-[#123C32]/10">
                    <strong className="text-[#123C32] block">4. Dedicated Support Desk</strong>
                    <span>
                      Reach us anytime via{" "}
                      <Link href="/contact-us" className="underline font-semibold text-[#087D58]">
                        Contact Us
                      </Link>{" "}
                      for any contribution query.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-14">
          <HeadingBox
            eyebrow="Governance & Stewardship"
            title="A Mission Focused on Social Benefit"
            description="Scavex Uplift India Foundation is intended to carry out its activities in a non-profit and charitable manner, applying income strictly towards its stated organisational objectives in accordance with applicable laws."
            accent="emerald"
          />
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="text-center space-y-2">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#087D58]">
                Donor, Scheme &amp; Governance Clarity
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#123C32]">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="institutional-accordion space-y-3">
              <details open>
                <summary>Is Uplift India (Scavex Foundation) a government or state body?</summary>
                <div className="px-6 pb-5 text-sm text-[#252B29]/85 leading-relaxed">
                  No. Scavex Uplift India Foundation (Uplift India / Scavex Foundation) is an
                  independent, private non-profit community unit based in Erippalayam, Udumalpet
                  (642126) — never a state or central government body. Community outreach here is
                  kept strictly separate from paid commercial units on{" "}
                  <a
                    href="https://www.scavex.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-[#087D58]"
                  >
                    Scavex
                  </a>{" "}
                  and{" "}
                  <a
                    href="https://www.josiyar.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-[#087D58]"
                  >
                    Josiyar.in
                  </a>
                  .
                </div>
              </details>
              <details>
                <summary>
                  Does Scavex Foundation guarantee grant, loan, or welfare scheme approval?
                </summary>
                <div className="px-6 pb-5 text-sm text-[#252B29]/85 leading-relaxed">
                  No. We provide honest public scheme awareness, eligibility checklists, and
                  document preparation guidance without guaranteeing approvals, subsidies, or loans.
                  Final decisions rest solely with the respective official government portals or
                  banks.
                </div>
              </details>
              <details>
                <summary>
                  How can residents in Udumalpet, Tirupur, or Coimbatore join mentoring or
                  scheme-checklist sessions?
                </summary>
                <div className="px-6 pb-5 text-sm text-[#252B29]/85 leading-relaxed">
                  Residents can visit our Udumalpet community desk (1/272 B, Vijaya Nagar,
                  Erippalayam, Udumalpet, Tirupur, Tamil Nadu 642126) during weekday hours (Monday to
                  Friday, 08:00 AM – 05:00 PM IST), or register online via{" "}
                  <Link href="/join-with-us" className="underline text-[#087D58]">
                    Join With Us
                  </Link>{" "}
                  and{" "}
                  <Link href="/contact-us" className="underline text-[#087D58]">
                    Contact Us
                  </Link>
                  .
                </div>
              </details>
              <details>
                <summary>
                  Is contributing through the Razorpay link safe, and when do I receive my receipt?
                </summary>
                <div className="px-6 pb-5 text-sm text-[#252B29]/85 leading-relaxed">
                  Yes. Clicking Donate opens Razorpay&apos;s official SSL-encrypted checkout page (
                  <code>https://razorpay.me/@scavexupliftindiafoundation</code>). Our foundation
                  issues your official <strong>Donation Receipt / Invoice within 24 hours</strong>.
                </div>
              </details>
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-[#F8F7F2] via-white to-[#FAF6EC] border-2 border-[#C6A052]/40 p-8 sm:p-12 lg:p-14 text-center space-y-6 shadow-[0_20px_50px_rgba(18,60,50,0.06)]">
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#123C32]">
              Be a Part of Meaningful Change
            </h2>
            <p className="text-base sm:text-lg text-[#252B29]/80 max-w-2xl mx-auto">
              Every contribution, partnership and act of participation can support education,
              community development, sustainability and public welfare.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                href="/funds-and-donations"
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[52px] px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-sm uppercase tracking-wider shadow-md"
              >
                MAKE A DONATION &rarr;
              </Link>
              <Link
                href="/join-with-us"
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[52px] px-8 py-3.5 rounded-xl bg-white border-2 border-[#123C32]/25 text-[#123C32] font-bold text-sm uppercase tracking-wider hover:bg-[#EAF0E9]"
              >
                JOIN WITH US &nearr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
