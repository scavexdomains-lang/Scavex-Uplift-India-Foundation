import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  FileCheck2,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  CHARITABLE_FOCUS_AREAS,
  REPRESENTATIVE_IMAGES,
  SITE_META,
} from "@/data/foundation";
import {
  HeroEntrance,
  InstitutionalReveal,
  LogoHighlightBeacon,
  SectionHeadingBox,
} from "@/components/MotionPrimitives";
import {
  DevelopmentDomainExplorer,
  ObjectivesInteractiveExplorer,
} from "@/components/HomeInteractiveShowcase";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Home",
  description:
    "Scavex Uplift India Foundation is committed to advancing education, social welfare, environmental sustainability, agricultural development, healthcare awareness, cultural preservation, and sports development.",
  path: "/",
});

export default function HomePage() {
  return (
    <div className="bg-white text-[#252B29]">
      {/* =====================================================================
          SECTION 01 — LUMINOUS LIGHT HERO + HIGHLIGHTED SCAVEX LOGO OPENING
      ===================================================================== */}
      <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 light-mesh-hero overflow-hidden border-b border-[#123C32]/10">
        <div
          aria-hidden="true"
          className="absolute inset-0 light-institutional-grid opacity-75 pointer-events-none"
        />

        <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Highlighted Opening Logo Showcase Pedestal */}
          <div className="mb-10 sm:mb-14">
            <LogoHighlightBeacon>
              <div className="rounded-3xl bg-white/95 backdrop-blur-md border border-[#C6A052]/40 p-5 sm:p-8 logo-halo-pulse">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
                    <div className="px-5 py-3.5 rounded-2xl bg-[#F8F7F2] border border-[#123C32]/12 shadow-inner">
                      <Image
                        src="/images/scavex-logo.webp"
                        alt="Scavex Uplift India Foundation Official Logo"
                        width={1560}
                        height={463}
                        priority
                        fetchPriority="high"
                        className="h-12 sm:h-16 w-auto object-contain"
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-[#EAF0E9] border border-[#087D58]/20 text-[11px] font-bold uppercase tracking-[0.2em] text-[#087D58]">
                        SCAVEX UPLIFT INDIA FOUNDATION
                      </span>
                      <p className="font-editorial italic text-lg sm:text-xl text-[#123C32]">
                        {SITE_META.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap justify-center md:justify-end gap-2">
                    {["Education", "Empowerment", "Sustainability", "Social Responsibility"].map(
                      (pill) => (
                        <span
                          key={pill}
                          className="px-3 py-1.5 rounded-full bg-[#FAF6EC] border border-[#C6A052]/40 text-xs font-semibold text-[#123C32]"
                        >
                          {pill}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </LogoHighlightBeacon>
          </div>

          {/* Main Hero Split: Highlighted Headline Box + Framed Documentary Visual */}
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <HeroEntrance delay={0.08}>
                <div className="rounded-2xl bg-white border border-[#123C32]/12 p-6 sm:p-8 shadow-[0_12px_36px_rgba(18,60,50,0.06)] relative overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#087D58] via-[#C6A052] to-[#123C32]"
                  />
                  <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[46px] text-[#123C32] leading-[1.12] tracking-tight">
                    Building Opportunities.{" "}
                    <span className="text-[#087D58]">Empowering Communities.</span>{" "}
                    Creating Lasting Change.
                  </h1>
                </div>
              </HeroEntrance>

              <HeroEntrance delay={0.16}>
                <div className="space-y-3 text-base sm:text-[17px] text-[#252B29]/85 leading-relaxed">
                  <p>
                    Scavex Uplift India Foundation is committed to advancing education, social
                    welfare, environmental sustainability, community development, cultural
                    preservation and public awareness through charitable and development-oriented
                    initiatives.
                  </p>
                  <p className="text-[#123C32] font-medium">
                    Our vision is to encourage informed communities, promote opportunities for
                    individuals and support initiatives that contribute to a more sustainable,
                    educated and empowered society.
                  </p>
                </div>
              </HeroEntrance>

              <HeroEntrance delay={0.24}>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                  <Link
                    href="/about"
                    className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-xs sm:text-sm tracking-[0.08em] uppercase hover:opacity-95 transition-opacity shadow-md"
                  >
                    <span>EXPLORE OUR MISSION</span>
                    <ArrowRight className="w-4 h-4 text-[#E9D8AE]" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/funds-and-donations"
                    className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 py-3.5 rounded-xl bg-white border-2 border-[#C6A052] text-[#123C32] font-bold text-xs sm:text-sm tracking-[0.08em] uppercase hover:bg-[#FAF6EC] transition-colors shadow-sm"
                  >
                    <span>SUPPORT OUR FOUNDATION</span>
                    <ArrowUpRight className="w-4 h-4 text-[#087D58]" aria-hidden="true" />
                  </Link>
                </div>
              </HeroEntrance>
            </div>

            <HeroEntrance delay={0.2} className="lg:col-span-6">
              <div className="relative">
                <figure className="rounded-3xl overflow-hidden bg-white p-2.5 border border-[#123C32]/12 shadow-[0_20px_50px_rgba(18,60,50,0.10)]">
                  <div className="relative rounded-2xl overflow-hidden h-[290px] sm:h-[400px] lg:h-[430px]">
                    <Image
                      src={REPRESENTATIVE_IMAGES.heroCommunity.src}
                      alt={REPRESENTATIVE_IMAGES.heroCommunity.alt}
                      fill
                      priority
                      fetchPriority="high"
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="px-3 pt-3 pb-1 text-xs text-[#252B29]/70 flex items-center justify-between gap-2">
                    <span>{REPRESENTATIVE_IMAGES.heroCommunity.caption}</span>
                    <span className="text-[11px] font-bold text-[#087D58] shrink-0">
                      7 Core Objectives
                    </span>
                  </figcaption>
                </figure>
              </div>
            </HeroEntrance>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02 — INSTITUTIONAL INTRODUCTION
      ===================================================================== */}
      <section className="py-16 sm:py-24 bg-[#F8F7F2] border-b border-[#123C32]/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeadingBox
            eyebrow="Institutional Introduction"
            title="A Commitment to People, Progress and Social Responsibility"
            accent="emerald"
          />

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <InstitutionalReveal className="lg:col-span-6 space-y-5">
              <div className="space-y-4 text-[#252B29]/90 text-base sm:text-[17px] leading-relaxed">
                <p>
                  Scavex Uplift India Foundation is established with a broad vision of supporting
                  social development and public welfare through education, awareness, community
                  participation, environmental sustainability and cultural preservation.
                </p>
                <p>
                  The foundation&apos;s objectives bring together multiple areas of public interest,
                  including educational development, employability, entrepreneurship, agriculture,
                  environmental conservation, healthcare awareness, women&apos;s welfare, sports
                  development and traditional knowledge.
                </p>
                <p>
                  Its approach is centred on creating awareness, supporting community initiatives
                  and encouraging individuals to participate in activities that contribute to
                  long-term social progress.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="p-5 rounded-xl bg-white border border-[#123C32]/10 shadow-2xs">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#087D58]">
                    Non-Profit Mandate
                  </p>
                  <p className="text-sm text-[#252B29] mt-1">
                    Pursuing charitable public welfare without profit-earning motive.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-white border border-[#123C32]/10 shadow-2xs">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#087D58]">
                    Holistic Scope
                  </p>
                  <p className="text-sm text-[#252B29] mt-1">
                    Seven integrated pillars spanning education, ecology, culture, and sports.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2.5 min-h-[48px] px-6 py-3 rounded-lg bg-[#123C32] text-white font-semibold text-sm hover:bg-[#087D58] transition-colors shadow-sm"
                >
                  <span>Explore Institutional Profile</span>
                  <ArrowRight className="w-4 h-4 text-[#E9D8AE]" aria-hidden="true" />
                </Link>
              </div>
            </InstitutionalReveal>

            <InstitutionalReveal delay={0.1} className="lg:col-span-6">
              <figure className="rounded-3xl overflow-hidden bg-white p-2.5 border border-[#123C32]/12 shadow-lg">
                <div className="relative rounded-2xl overflow-hidden h-[280px] sm:h-[380px]">
                  <Image
                    src={REPRESENTATIVE_IMAGES.aboutVision.src}
                    alt={REPRESENTATIVE_IMAGES.aboutVision.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-3 pt-3 pb-1 text-xs text-[#252B29]/70">
                  {REPRESENTATIVE_IMAGES.aboutVision.caption}
                </figcaption>
              </figure>
            </InstitutionalReveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 03 — OUR CORE OBJECTIVES (Interactive 7-Pillar Light Stage)
      ===================================================================== */}
      <section className="py-16 sm:py-24 bg-white light-institutional-grid">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeadingBox
            eyebrow="Our Core Objectives"
            title="A Broad Vision for a Better Society"
            description="Select any of the seven institutional objective pillars below to inspect its focus and explore the corresponding charity service initiatives."
            accent="gold"
          />

          <ObjectivesInteractiveExplorer />
        </div>
      </section>

      {/* =====================================================================
          SECTION 04 — INTERACTIVE DEVELOPMENT FOCUS EXPLORER (Clean, Non-Dumped)
      ===================================================================== */}
      <section className="py-16 sm:py-24 light-sage-wash border-y border-[#123C32]/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeadingBox
            eyebrow="Our Charitable Focus"
            title="Working Across Multiple Areas of Social Development"
            description="Browse our dedicated development domains—from education and sustainable agriculture to women's welfare, cricket, cultural heritage, science awareness, and humanitarian preparedness."
            align="center"
            accent="forest"
          />

          <DevelopmentDomainExplorer />

          {/* Clean 8-Area Quick Directory Strip */}
          <div className="pt-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
              {CHARITABLE_FOCUS_AREAS.map((area) => (
                <Link
                  key={area.title}
                  href={area.href}
                  className="p-3.5 rounded-xl bg-white/90 border border-[#123C32]/10 hover:border-[#087D58] hover:shadow-sm transition-all text-center flex flex-col items-center justify-center gap-1.5"
                >
                  <span className="text-xs font-bold text-[#123C32] leading-snug">
                    {area.title}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 05 — NON-PROFIT COMMITMENT & LUMINOUS FINAL CTA
      ===================================================================== */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeadingBox
            eyebrow="Governance & Stewardship"
            title="A Mission Focused on Social Benefit"
            description="Scavex Uplift India Foundation is intended to carry out its activities in a non-profit and charitable manner, applying income strictly towards its stated organisational objectives in accordance with applicable laws."
            accent="emerald"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {[
              {
                icon: Compass,
                title: "Charitable Objectives",
                desc: "Every initiative aligns with our non-profit educational, environmental, cultural, and social mandate.",
              },
              {
                icon: Scale,
                title: "Responsible Finance",
                desc: "Income is dedicated solely to advancing stated organisational objects under applicable law.",
              },
              {
                icon: Users,
                title: "Public Participation",
                desc: "Open pathways for volunteers, educators, professionals, and community supporters.",
              },
              {
                icon: ShieldCheck,
                title: "Transparent Donations",
                desc: "Server-verified Razorpay order creation and cryptographic payment verification.",
              },
              {
                icon: FileCheck2,
                title: "Clear Recordkeeping",
                desc: "Official electronic Donation Receipts issued strictly after verified successful payment.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <InstitutionalReveal key={item.title}>
                  <div className="h-full p-6 rounded-2xl bg-[#F8F7F2] border border-[#123C32]/10 space-y-3 hover:bg-white hover:shadow-md transition-all">
                    <div className="w-11 h-11 rounded-xl bg-[#EAF0E9] border border-[#087D58]/20 text-[#087D58] flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display font-bold text-base text-[#123C32]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#252B29]/80 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </InstitutionalReveal>
              );
            })}
          </div>

          {/* Luminous Champagne & Ivory Final CTA Card */}
          <InstitutionalReveal>
            <div className="rounded-3xl bg-gradient-to-br from-[#F8F7F2] via-white to-[#FAF6EC] border-2 border-[#C6A052]/40 p-8 sm:p-12 lg:p-14 text-center space-y-6 shadow-[0_20px_50px_rgba(18,60,50,0.06)]">
              <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#EAF0E9] border border-[#087D58]/20 text-xs font-bold uppercase tracking-[0.2em] text-[#087D58]">
                Participate &amp; Contribute
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#123C32] leading-tight">
                Be a Part of Meaningful Change
              </h2>
              <p className="text-base sm:text-lg text-[#252B29]/80 leading-relaxed max-w-2xl mx-auto">
                Every contribution, partnership and act of participation can support the wider
                mission of education, community development, sustainability and public welfare.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                <Link
                  href="/funds-and-donations"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-sm tracking-[0.08em] uppercase hover:opacity-95 transition-opacity shadow-md"
                >
                  <span>MAKE A DONATION</span>
                  <ArrowRight className="w-4 h-4 text-[#E9D8AE]" aria-hidden="true" />
                </Link>
                <Link
                  href="/join-with-us"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 py-3.5 rounded-xl bg-white border-2 border-[#123C32]/25 text-[#123C32] font-bold text-sm tracking-[0.08em] uppercase hover:bg-[#EAF0E9] transition-colors"
                >
                  <span>JOIN WITH US</span>
                  <ArrowUpRight className="w-4 h-4 text-[#087D58]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </InstitutionalReveal>
        </div>
      </section>
    </div>
  );
}
