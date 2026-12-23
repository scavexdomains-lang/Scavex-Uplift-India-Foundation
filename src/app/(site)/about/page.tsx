import type { Metadata } from "next";
import Link from "next/link";
import { PillarsAccordion, SynergyWheel } from "@/components/InteractiveExplorers";
import JsonLd from "@/components/JsonLd";
import { Breadcrumbs, HeadingBox } from "@/components/PageHelpers";
import {
  CHARITY_CATEGORIES,
  CHARTER_CLAUSES,
  REPRESENTATIVE_IMAGES,
  SITE_META,
} from "@/data/foundation";
import { buildPageJsonLd, buildPageMetadata, type FaqEntry } from "@/lib/seo";

const ABOUT_DESC =
  "About Uplift India by Scavex Foundation in Udumalpet: private non-government unit serving Tirupur & Coimbatore with enterprise & scheme mentoring.";

const ABOUT_FAQS: FaqEntry[] = [
  {
    q: "What are the core pillars of Scavex Uplift India Foundation?",
    a: "The foundation operates across seven core institutional pillars covering Education and Skill Development, Social Welfare and Civic Responsibility, Environmental Sustainability and Agriculture, Women Welfare, Healthcare Awareness, Cultural and Spiritual Heritage, and Sports, Yoga, Cricket, and Science Innovation.",
  },
  {
    q: "Is Scavex Uplift India Foundation operated on a non-profit basis and separate from Scavex.in?",
    a: "Yes. Scavex Uplift India Foundation (Uplift India) is a private non-profit community unit founded by P. Senthilbalaji, operating strictly separate from commercial divisions on Scavex (https://www.scavex.in/) and Josiyar.in (https://www.josiyar.in/).",
  },
];

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description: ABOUT_DESC,
  path: "/about",
  keywords: [
    "about Scavex Foundation",
    "Uplift India Udumalpet",
    "non-profit governance Tamil Nadu",
    "seven core pillars",
  ],
});

export default function AboutPage() {
  const totalCats = CHARITY_CATEGORIES.length;
  const totalSubs = CHARITY_CATEGORIES.reduce((s, c) => s + c.subcategories.length, 0);

  const jsonLd = buildPageJsonLd({
    title: "About",
    description: ABOUT_DESC,
    path: "/about",
    pageType: "AboutPage",
    faqs: ABOUT_FAQS,
  });

  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 light-mesh-hero border-b border-[#123C32]/10 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 light-institutional-grid opacity-70 pointer-events-none"
        />
        <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }]} />
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <HeadingBox
                eyebrow="Institutional Profile"
                title="About Scavex Uplift India Foundation"
                tag="h1"
                accent="emerald"
              />
              <div className="inline-flex flex-wrap items-center gap-3 px-4 py-2.5 rounded-xl bg-white border border-[#C6A052]/40 shadow-2xs">
                <span className="font-brand text-[10px] sm:text-xs text-[#123C32]">
                  SCAVEX UPLIFT INDIA FOUNDATION
                </span>
                <span className="text-[#C6A052]" aria-hidden="true">
                  &bull;
                </span>
                <span className="font-editorial italic text-base text-[#087D58]">
                  {SITE_META.tagline}
                </span>
              </div>
              <div className="rounded-2xl bg-white/95 border border-[#123C32]/12 p-6 sm:p-8 shadow-sm space-y-4 text-base sm:text-lg text-[#252B29]/85 leading-relaxed">
                <p>
                  <span className="font-brand text-[0.82em] text-[#123C32]">
                    SCAVEX UPLIFT INDIA FOUNDATION
                  </span>{" "}
                  (<strong>Uplift India</strong> / <strong>Scavex Foundation</strong>) is a
                  private, non-government community unit founded by{" "}
                  <a
                    href="https://www.senthilbalajip.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-semibold text-[#087D58]"
                  >
                    P. Senthilbalaji
                  </a>
                  , operating from{" "}
                  <strong>
                    1/272 B, Vijaya Nagar, Erippalayam, Udumalpet, Tirupur, Tamil Nadu 642126
                  </strong>{" "}
                  (Monday–Friday, 08:00 AM – 05:00 PM IST).
                </p>
                <p>
                  Serving Udumalpet, Tirupur, Coimbatore, Pollachi, and Tamil Nadu, the foundation
                  advances local enterprise mentoring, welfare outreach, and state/central scheme
                  paperwork checklists while staying strictly separate from paid commercial units on{" "}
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
                  </a>
                  .
                </p>
              </div>
            </div>
            <div className="lg:col-span-5 space-y-5">
              <figure className="rounded-3xl overflow-hidden bg-white p-2.5 border border-[#123C32]/12 shadow-lg">
                <div className="relative rounded-2xl overflow-hidden h-[240px] sm:h-[310px]">
                  <img
                    src={REPRESENTATIVE_IMAGES.aboutVision.src}
                    alt={REPRESENTATIVE_IMAGES.aboutVision.alt}
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-3 pt-2.5 pb-1 text-[11px] text-[#252B29]/70">
                  {REPRESENTATIVE_IMAGES.aboutVision.caption}
                </figcaption>
              </figure>
              <div className="grid grid-cols-2 gap-3.5">
                <div className="rounded-2xl bg-white border border-[#123C32]/12 p-4 shadow-2xs">
                  <span className="font-display font-extrabold text-2xl text-[#087D58]">07</span>
                  <p className="text-xs font-semibold text-[#123C32] mt-0.5">
                    Institutional Pillars
                  </p>
                </div>
                <div className="rounded-2xl bg-white border border-[#123C32]/12 p-4 shadow-2xs">
                  <span className="font-display font-extrabold text-2xl text-[#087D58]">
                    {totalCats}
                  </span>
                  <p className="text-xs font-semibold text-[#123C32] mt-0.5">Service Categories</p>
                </div>
                <div className="rounded-2xl bg-white border border-[#123C32]/12 p-4 shadow-2xs">
                  <span className="font-display font-extrabold text-2xl text-[#087D58]">
                    {totalSubs}
                  </span>
                  <p className="text-xs font-semibold text-[#123C32] mt-0.5">Focus Initiatives</p>
                </div>
                <div className="rounded-2xl bg-white border border-[#123C32]/12 p-4 shadow-2xs">
                  <span className="font-display font-extrabold text-2xl text-[#8B6821]">100%</span>
                  <p className="text-xs font-semibold text-[#123C32] mt-0.5">Non-Profit Mandate</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F8F7F2] border-b border-[#123C32]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="rounded-3xl bg-white p-8 sm:p-10 border border-[#123C32]/12 shadow-sm space-y-5 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#087D58] to-[#C6A052]"
            />
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-xs font-bold uppercase tracking-wider">
              Our Vision
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#123C32]">
              A More Educated, Empowered and Sustainable Society
            </h2>
            <p className="text-base sm:text-[17px] text-[#252B29]/85 leading-relaxed">
              To encourage a society in which individuals and communities have access to educational
              opportunities, awareness, knowledge, sustainable development initiatives and meaningful
              participation in social progress.
            </p>
          </div>
          <div className="rounded-3xl bg-gradient-to-br from-white via-[#FAF6EC] to-[#EAF0E9]/60 p-8 sm:p-10 border border-[#C6A052]/40 shadow-sm space-y-5 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C6A052] to-[#123C32]"
            />
            <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-[#C6A052]/40 text-[#8B6821] text-xs font-bold uppercase tracking-wider">
              Our Mission
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#123C32]">
              Supporting Development Through Awareness and Participation
            </h2>
            <p className="text-base sm:text-[17px] text-[#252B29]/85 leading-relaxed">
              To promote education, environmental conservation, agricultural development, social
              welfare, women&apos;s empowerment, public health awareness, cultural preservation and
              sports development through charitable and non-profit activities.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white light-institutional-grid">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 space-y-12">
          <HeadingBox
            eyebrow="Seven Institutional Pillars"
            title="Our Organisational Objectives"
            description="Compare our seven pillars interactively in the explorer below, or expand any detailed pillar dossier underneath."
            accent="gold"
          />
          <SynergyWheel />
          <PillarsAccordion />

          <div className="rounded-3xl bg-[#F8F7F2] border border-[#123C32]/12 p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#087D58]">
                  Official Charter Structure
                </span>
                <h3 className="font-display font-bold text-2xl text-[#123C32] mt-1">
                  Four Core Governing Object Clauses
                </h3>
              </div>
              <Link
                href="/#core-objectives"
                className="text-xs font-bold uppercase tracking-wider text-[#087D58] hover:text-[#123C32]"
              >
                Inspect Interactive Clauses on Home &rarr;
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {CHARTER_CLAUSES.map((c) => (
                <div
                  key={c.clauseNumber}
                  className="p-5 rounded-2xl bg-white border border-[#123C32]/10 space-y-2"
                >
                  <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-[#EAF0E9] text-[#087D58]">
                    CLAUSE {c.clauseNumber}
                  </span>
                  <h4 className="font-display font-bold text-base text-[#123C32]">
                    {c.shortLabel}
                  </h4>
                  <p className="text-xs text-[#252B29]/75 leading-relaxed">{c.subtitle}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#EAF0E9] border-y border-[#087D58]/20">
        <div className="max-w-4xl mx-auto px-5 sm:px-6 text-center space-y-6">
          <HeadingBox
            eyebrow="Non-Profit Philosophy"
            title="Social Benefit Above Commercial Profit"
            description="The foundation's objectives are to be pursued on a non-profit and charitable basis. Income generated or received is intended to be applied towards the organisation's stated objects in accordance with applicable laws."
            align="center"
            accent="forest"
          />
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#F8F7F2]">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <div className="rounded-3xl bg-white border border-[#C6A052]/40 p-8 sm:p-12 text-center space-y-6 shadow-md">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#123C32]">
              Together, We Can Build a Stronger Future.
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                href="/charity-services"
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[50px] px-7 py-3 rounded-xl bg-white border-2 border-[#123C32]/20 text-[#123C32] font-bold text-sm hover:bg-[#EAF0E9]"
              >
                Explore Charity Services &rarr;
              </Link>
              <Link
                href="/funds-and-donations"
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[50px] px-7 py-3 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-sm shadow-sm"
              >
                Support Our Mission &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
