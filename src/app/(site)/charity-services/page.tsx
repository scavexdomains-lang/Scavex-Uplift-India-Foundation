import type { Metadata } from "next";
import Link from "next/link";
import {
  CharityDirectorySearch,
  MandateScopeChart,
} from "@/components/InteractiveExplorers";
import JsonLd from "@/components/JsonLd";
import { Breadcrumbs, GuideBanner, HeadingBox } from "@/components/PageHelpers";
import { CHARITY_CATEGORIES, REPRESENTATIVE_IMAGES } from "@/data/foundation";
import { buildPageJsonLd, buildPageMetadata, type FaqEntry } from "@/lib/seo";

const SERVICES_DESC =
  "Uplift India charity services by Scavex Foundation: enterprise mentoring, welfare drives, youth skills, health camps & scheme paperwork checklists.";

const SERVICES_FAQS: FaqEntry[] = [
  {
    q: "What charitable services does Scavex Uplift India Foundation provide?",
    a: "The foundation runs programmes across 11 categories and 87 focus initiatives including Education & Skill Development, Local Enterprise Mentoring, Social Welfare & Humanitarian Relief, Scheme Paperwork Checklists, Environmental Sustainability, Sustainable Agriculture, Women Welfare, Healthcare & Yoga Wellbeing, Cultural Heritage, Sports & Cricket Development, and Science & Space Awareness.",
  },
];

export const metadata: Metadata = buildPageMetadata({
  title: "Charity Services",
  description: SERVICES_DESC,
  path: "/charity-services",
  keywords: [
    "charitable services Udumalpet",
    "community welfare programmes Tirupur",
    "youth cricket coaching Coimbatore",
    "scheme paperwork guidance",
  ],
});

export default function CharityServicesPage() {
  const totalCats = CHARITY_CATEGORIES.length;
  const totalSubs = CHARITY_CATEGORIES.reduce((s, c) => s + c.subcategories.length, 0);

  const jsonLd = buildPageJsonLd({
    title: "Charity Services",
    description: SERVICES_DESC,
    path: "/charity-services",
    pageType: "CollectionPage",
    faqs: SERVICES_FAQS,
    includeFocusList: true,
  });

  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-18 light-mesh-hero border-b border-[#123C32]/10 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 light-institutional-grid opacity-70 pointer-events-none"
        />
        <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Charity Services", href: "/charity-services" },
            ]}
          />
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-8 space-y-6">
              <HeadingBox
                eyebrow="Institutional Service Directory"
                title="Charity Services & Development Objectives"
                description={`Scavex Uplift India Foundation aims to promote social progress across ${totalCats} structured charitable categories and ${totalSubs} focus areas.`}
                tag="h1"
                accent="emerald"
              />
            </div>
            <div className="lg:col-span-4">
              <figure className="rounded-3xl overflow-hidden bg-white p-2.5 border border-[#123C32]/12 shadow-lg">
                <div className="relative rounded-2xl overflow-hidden h-[200px] sm:h-[240px]">
                  <img
                    src={REPRESENTATIVE_IMAGES.educationSkills.src}
                    alt={REPRESENTATIVE_IMAGES.educationSkills.alt}
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-3 pt-2.5 pb-1 text-[11px] text-[#252B29]/70 flex items-center justify-between gap-2">
                  <span>
                    {totalCats} Categories &bull; {totalSubs} Initiatives
                  </span>
                  <span className="font-bold text-[#087D58]">Full Directory</span>
                </figcaption>
              </figure>
            </div>
          </div>

          <GuideBanner
            badge="How to Browse This Directory"
            steps={[
              "Search by keyword or click any category tag below to jump directly to its section",
              "Explore category counts visually using the Scope Chart",
              "Click Support This Objective or Join With Us inside any category",
            ]}
          />

          <CharityDirectorySearch />

          <nav aria-label="Service Categories" className="flex flex-wrap gap-2">
            {CHARITY_CATEGORIES.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="px-3.5 py-2 rounded-lg bg-white hover:bg-[#EAF0E9] border border-[#123C32]/15 text-xs font-semibold text-[#123C32] shadow-2xs"
              >
                <span className="text-[#087D58] font-mono mr-1.5">{c.number}.</span>
                {c.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-[#F8F7F2] border-b border-[#123C32]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8">
          <MandateScopeChart />
        </div>
      </section>

      {CHARITY_CATEGORIES.map((cat, idx) => (
        <section
          key={cat.id}
          id={cat.id}
          className={`py-14 sm:py-18 border-b border-[#123C32]/10 scroll-mt-24 ${
            idx % 2 === 0 ? "bg-white" : "bg-[#F8F7F2]"
          }`}
        >
          <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <figure className="rounded-2xl overflow-hidden bg-white p-2 border border-[#123C32]/12 shadow-md">
                <div className="relative rounded-xl overflow-hidden h-[240px] sm:h-[300px]">
                  <img
                    src={cat.image.src}
                    alt={cat.image.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-3 left-3 px-3 py-1 rounded bg-white/95 text-[#123C32] text-xs font-bold">
                    Category {cat.number}
                  </span>
                </div>
                <figcaption className="px-2 pt-2.5 pb-1 text-xs text-[#252B29]/70">
                  {cat.image.caption}
                </figcaption>
              </figure>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block px-3 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-xs font-bold uppercase tracking-wider">
                Category {cat.number}
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#123C32] border-l-4 border-[#087D58] pl-4">
                {cat.title}
              </h2>
              <p className="text-base sm:text-[17px] text-[#252B29]/85 leading-relaxed">
                {cat.description}
              </p>
              <div className="grid sm:grid-cols-2 gap-3 pt-1">
                {cat.subcategories.map((sub, sIdx) => (
                  <div
                    key={sIdx}
                    className="obj-tile-highlight p-3.5 rounded-xl bg-white border border-[#123C32]/12 border-l-4 border-l-[#087D58] text-sm font-semibold text-[#123C32] flex items-start gap-2.5"
                  >
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#EAF0E9] text-[#087D58] shrink-0">
                      {String(sIdx + 1).padStart(2, "0")}
                    </span>
                    <span className="leading-snug">{sub}</span>
                  </div>
                ))}
              </div>
              {cat.objectiveNote && (
                <div className="p-4 rounded-xl bg-[#FAF6EC] border border-[#C6A052]/40 text-xs sm:text-sm text-[#252B29]/85">
                  <strong>Statutory Alignment:</strong> {cat.objectiveNote}
                </div>
              )}
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={`/funds-and-donations?purpose=${encodeURIComponent(cat.donationCategory)}#donation-form`}
                  className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-lg bg-[#123C32] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#087D58]"
                >
                  Support This Objective &rarr;
                </Link>
                <Link
                  href="/join-with-us"
                  className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-lg bg-white border border-[#123C32]/20 text-[#123C32] text-xs font-bold uppercase tracking-wider hover:bg-[#EAF0E9]"
                >
                  Join With Us &nearr;
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="py-16 bg-[#F8F7F2]">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <div className="rounded-3xl bg-white border border-[#C6A052]/40 p-8 sm:p-12 text-center space-y-5 shadow-md">
            <h2 className="font-display font-bold text-3xl text-[#123C32]">
              Support These Charitable Objectives
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                href="/funds-and-donations"
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[50px] px-7 py-3 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-sm uppercase tracking-wider"
              >
                Make a Contribution &rarr;
              </Link>
              <Link
                href="/join-with-us"
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[50px] px-7 py-3 rounded-xl bg-white border-2 border-[#123C32]/20 text-[#123C32] font-bold text-sm uppercase tracking-wider"
              >
                Join With Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
