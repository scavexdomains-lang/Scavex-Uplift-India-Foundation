import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  FileCheck2,
  HeartHandshake,
  Leaf,
  Microscope,
  Scale,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import {
  CHARITABLE_FOCUS_AREAS,
  CORE_OBJECTIVES,
  REPRESENTATIVE_IMAGES,
  SITE_META,
} from "@/data/foundation";
import { HeroEntrance, InstitutionalReveal } from "@/components/MotionPrimitives";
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
          SECTION 01 — HERO EXPERIENCE
      ===================================================================== */}
      <section className="relative min-h-[88svh] lg:min-h-[92svh] flex items-end pt-28 pb-14 lg:pb-20 overflow-hidden bg-[#0C2A23]">
        <Image
          src={REPRESENTATIVE_IMAGES.heroCommunity.src}
          alt={REPRESENTATIVE_IMAGES.heroCommunity.alt}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        {/* Layered Deep Forest Green Institutional Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0C2A23] via-[#123C32]/75 to-[#0C2A23]/65"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 dark-institutional-grid opacity-55 pointer-events-none"
        />

        <div className="relative z-10 max-w-[1380px] w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-8 space-y-6">
              <HeroEntrance delay={0.05}>
                <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-[#C6A052]/40">
                  <span className="w-2 h-2 rounded-full bg-[#C6A052]" aria-hidden="true" />
                  <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase text-[#E9D8AE]">
                    SCAVEX UPLIFT INDIA FOUNDATION
                  </span>
                </div>
              </HeroEntrance>

              <HeroEntrance delay={0.12}>
                <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-[58px] text-white leading-[1.08] tracking-tight">
                  Building Opportunities.{" "}
                  <span className="text-[#E9D8AE]">Empowering Communities.</span>{" "}
                  Creating Lasting Change.
                </h1>
              </HeroEntrance>

              <HeroEntrance delay={0.2}>
                <div className="max-w-2xl space-y-3 text-base sm:text-[17px] text-white/85 leading-relaxed">
                  <p>
                    Scavex Uplift India Foundation is committed to advancing education, social
                    welfare, environmental sustainability, community development, cultural
                    preservation and public awareness through charitable and development-oriented
                    initiatives.
                  </p>
                  <p className="text-[#E9D8AE]/90">
                    Our vision is to encourage informed communities, promote opportunities for
                    individuals and support initiatives that contribute to a more sustainable,
                    educated and empowered society.
                  </p>
                </div>
              </HeroEntrance>

              <HeroEntrance delay={0.28}>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                  <Link
                    href="/about"
                    className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 py-3.5 rounded-md bg-[#C6A052] text-[#123C32] font-bold text-xs sm:text-sm tracking-[0.08em] uppercase hover:bg-[#E9D8AE] transition-colors shadow-lg"
                  >
                    <span>EXPLORE OUR MISSION</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/funds-and-donations"
                    className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 py-3.5 rounded-md bg-white/10 backdrop-blur-sm border border-white/30 text-white font-semibold text-xs sm:text-sm tracking-[0.08em] uppercase hover:bg-white hover:text-[#123C32] transition-colors"
                  >
                    <span>SUPPORT OUR FOUNDATION</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </HeroEntrance>
            </div>

            {/* Institutional Pillar Panel on Right */}
            <HeroEntrance delay={0.32} className="lg:col-span-4">
              <div className="bg-[#123C32]/85 backdrop-blur-md border border-[#C6A052]/35 rounded-xl p-6 text-white space-y-4 shadow-2xl">
                <p className="font-editorial italic text-xl text-[#E9D8AE]">
                  &ldquo;{SITE_META.tagline}&rdquo;
                </p>
                <div className="h-px bg-white/15" />
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C6A052]">
                  {SITE_META.supportingPhrase}
                </p>
                <p className="text-xs text-white/75 leading-relaxed">
                  Representative thematic photography shown across this portal illustrates the
                  foundation&apos;s charitable objectives and future development focus areas.
                </p>
              </div>
            </HeroEntrance>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02 — INTRODUCTION
      ===================================================================== */}
      <section className="py-16 sm:py-24 bg-[#F8F7F2] border-b border-[#123C32]/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <InstitutionalReveal className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#087D58]">
                  Institutional Introduction
                </span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] text-[#123C32] leading-[1.14]">
                  A Commitment to People, Progress and Social Responsibility
                </h2>
              </div>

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

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-lg bg-white border border-[#123C32]/10">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#087D58]">
                    Non-Profit Mandate
                  </p>
                  <p className="text-sm text-[#252B29] mt-1">
                    Pursuing charitable public welfare without profit-earning motive.
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-white border border-[#123C32]/10">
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
                  className="inline-flex items-center gap-2.5 min-h-[48px] px-6 py-3 rounded-md bg-[#123C32] text-white font-semibold text-sm hover:bg-[#087D58] transition-colors"
                >
                  <span>About Scavex Uplift India Foundation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </InstitutionalReveal>

            <InstitutionalReveal delay={0.12} className="lg:col-span-6">
              <figure className="relative rounded-2xl overflow-hidden shadow-xl border border-[#123C32]/10 bg-[#123C32]">
                <Image
                  src={REPRESENTATIVE_IMAGES.aboutVision.src}
                  alt={REPRESENTATIVE_IMAGES.aboutVision.alt}
                  width={1600}
                  height={900}
                  loading="lazy"
                  className="w-full h-[320px] sm:h-[420px] lg:h-[480px] object-cover"
                />
                <figcaption className="px-5 py-3 bg-[#123C32] text-xs text-[#E9D8AE] border-t border-[#C6A052]/30">
                  {REPRESENTATIVE_IMAGES.aboutVision.caption}
                </figcaption>
              </figure>
            </InstitutionalReveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 03 — OUR CORE OBJECTIVES (7 Visually Distinct Categories)
      ===================================================================== */}
      <section className="py-16 sm:py-24 bg-white institutional-grid-bg">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <InstitutionalReveal className="max-w-3xl mb-12 sm:mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#087D58]">
              Our Core Objectives
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] text-[#123C32] mt-2 leading-tight">
              A Broad Vision for a Better Society
            </h2>
            <p className="text-base sm:text-lg text-[#252B29]/80 mt-4 leading-relaxed">
              Seven distinct institutional objective areas designed to foster knowledge,
              resilience, sustainability, heritage preservation, and community wellbeing.
            </p>
          </InstitutionalReveal>

          {/* Distinct Editorial Arrangements — No Identical Card Grid */}
          <div className="space-y-8">
            {/* Objective 01 — Full-width Feature Split */}
            <InstitutionalReveal>
              <article className="grid lg:grid-cols-12 rounded-2xl overflow-hidden border border-[#123C32]/15 bg-[#F8F7F2] shadow-sm">
                <div className="lg:col-span-5 relative min-h-[240px] sm:min-h-[300px]">
                  <Image
                    src={CORE_OBJECTIVES[0].image.src}
                    alt={CORE_OBJECTIVES[0].image.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-[#123C32] text-[#E9D8AE]">
                        01
                      </span>
                      <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#087D58]">
                        Academic &amp; Vocational Pathways
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#123C32] mb-3">
                      {CORE_OBJECTIVES[0].title}
                    </h3>
                    <p className="text-base text-[#252B29]/85 leading-relaxed max-w-2xl">
                      {CORE_OBJECTIVES[0].summary}
                    </p>
                  </div>
                  <div className="mt-6 pt-5 border-t border-[#123C32]/10 flex items-center justify-between">
                    <span className="text-xs text-[#252B29]/65">
                      Academic, Language, Media &amp; Skill Education
                    </span>
                    <Link
                      href={CORE_OBJECTIVES[0].anchor}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#123C32] hover:text-[#087D58]"
                    >
                      <span>Explore More</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </InstitutionalReveal>

            {/* Objectives 02 & 03 — Asymmetric 5 / 7 Pairing */}
            <div className="grid lg:grid-cols-12 gap-8">
              <InstitutionalReveal className="lg:col-span-5">
                <article className="h-full rounded-2xl overflow-hidden bg-[#EAF0E9] border border-[#087D58]/20 flex flex-col justify-between p-7 sm:p-9">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-editorial text-4xl font-bold text-[#087D58]">02</span>
                      <HeartHandshake className="w-6 h-6 text-[#123C32]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display font-bold text-2xl text-[#123C32]">
                      {CORE_OBJECTIVES[1].title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#252B29]/85 leading-relaxed">
                      {CORE_OBJECTIVES[1].summary}
                    </p>
                  </div>
                  <div className="mt-6 space-y-4">
                    <div className="relative h-44 rounded-xl overflow-hidden">
                      <Image
                        src={CORE_OBJECTIVES[1].image.src}
                        alt={CORE_OBJECTIVES[1].image.alt}
                        fill
                        loading="lazy"
                        sizes="(max-width: 1024px) 100vw, 38vw"
                        className="object-cover"
                      />
                    </div>
                    <Link
                      href={CORE_OBJECTIVES[1].anchor}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#123C32] hover:text-[#087D58]"
                    >
                      <span>Explore More</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </InstitutionalReveal>

              <InstitutionalReveal delay={0.08} className="lg:col-span-7">
                <article className="relative h-full min-h-[380px] rounded-2xl overflow-hidden bg-[#123C32] text-white flex flex-col justify-end p-7 sm:p-10">
                  <Image
                    src={CORE_OBJECTIVES[2].image.src}
                    alt={CORE_OBJECTIVES[2].image.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover opacity-45"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0C2A23] via-[#123C32]/75 to-transparent"
                  />
                  <div className="relative z-10 space-y-4 max-w-xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C6A052]/20 border border-[#C6A052]/40 text-xs font-bold text-[#E9D8AE]">
                      <span>03</span>
                      <span>•</span>
                      <span>ECOLOGICAL STEWARDSHIP</span>
                    </div>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                      {CORE_OBJECTIVES[2].title}
                    </h3>
                    <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                      {CORE_OBJECTIVES[2].summary}
                    </p>
                    <Link
                      href={CORE_OBJECTIVES[2].anchor}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#E9D8AE] hover:text-white pt-1"
                    >
                      <span>Explore More</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </InstitutionalReveal>
            </div>

            {/* Objectives 04 & 05 — Inverted Editorial Contrast */}
            <div className="grid lg:grid-cols-12 gap-8">
              <InstitutionalReveal className="lg:col-span-6">
                <article className="h-full rounded-2xl border border-[#123C32]/15 bg-white p-7 sm:p-9 shadow-sm flex flex-col justify-between gap-6">
                  <div className="flex flex-col sm:flex-row gap-6 items-start">
                    <div className="relative w-full sm:w-44 h-40 shrink-0 rounded-xl overflow-hidden">
                      <Image
                        src={CORE_OBJECTIVES[3].image.src}
                        alt={CORE_OBJECTIVES[3].image.alt}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, 176px"
                        className="object-cover"
                      />
                    </div>
                    <div className="space-y-2.5">
                      <span className="text-xs font-mono font-bold text-[#087D58] tracking-widest uppercase">
                        Objective 04
                      </span>
                      <h3 className="font-display font-bold text-2xl text-[#123C32]">
                        {CORE_OBJECTIVES[3].title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#252B29]/80 leading-relaxed">
                        {CORE_OBJECTIVES[3].summary}
                      </p>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-[#123C32]/10 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#087D58]">
                      <Leaf className="w-4 h-4" aria-hidden="true" />
                      Sustainable Farming &amp; Rural Outreach
                    </span>
                    <Link
                      href={CORE_OBJECTIVES[3].anchor}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#123C32] hover:text-[#087D58]"
                    >
                      <span>Explore More</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </InstitutionalReveal>

              <InstitutionalReveal delay={0.08} className="lg:col-span-6">
                <article className="h-full rounded-2xl border border-[#C6A052]/45 bg-gradient-to-br from-[#F8F7F2] to-[#E9D8AE]/30 p-7 sm:p-9 flex flex-col justify-between gap-6">
                  <div className="flex flex-col sm:flex-row-reverse gap-6 items-start">
                    <div className="relative w-full sm:w-44 h-40 shrink-0 rounded-xl overflow-hidden border border-[#C6A052]/40">
                      <Image
                        src={CORE_OBJECTIVES[4].image.src}
                        alt={CORE_OBJECTIVES[4].image.alt}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, 176px"
                        className="object-cover"
                      />
                    </div>
                    <div className="space-y-2.5">
                      <span className="text-xs font-mono font-bold text-[#93712A] tracking-widest uppercase">
                        Objective 05
                      </span>
                      <h3 className="font-display font-bold text-2xl text-[#123C32]">
                        {CORE_OBJECTIVES[4].title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#252B29]/85 leading-relaxed">
                        {CORE_OBJECTIVES[4].summary}
                      </p>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-[#C6A052]/30 flex items-center justify-between">
                    <span className="font-editorial italic text-base text-[#123C32]">
                      Traditional Knowledge &amp; Heritage
                    </span>
                    <Link
                      href={CORE_OBJECTIVES[4].anchor}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#123C32] hover:text-[#087D58]"
                    >
                      <span>Explore More</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </InstitutionalReveal>
            </div>

            {/* Objectives 06 & 07 — Emerald Band & Charcoal Sports Spotlight */}
            <div className="grid lg:grid-cols-12 gap-8">
              <InstitutionalReveal className="lg:col-span-6">
                <article className="h-full rounded-2xl overflow-hidden bg-[#087D58] text-white grid sm:grid-cols-5">
                  <div className="sm:col-span-3 p-7 sm:p-8 flex flex-col justify-between">
                    <div className="space-y-3">
                      <span className="inline-block text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-white/15 text-[#E9D8AE]">
                        06 • WELLBEING
                      </span>
                      <h3 className="font-display font-bold text-2xl text-white">
                        {CORE_OBJECTIVES[5].title}
                      </h3>
                      <p className="text-sm text-white/90 leading-relaxed">
                        {CORE_OBJECTIVES[5].summary}
                      </p>
                    </div>
                    <Link
                      href={CORE_OBJECTIVES[5].anchor}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#E9D8AE] hover:text-white mt-6"
                    >
                      <span>Explore More</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="sm:col-span-2 relative min-h-[200px]">
                    <Image
                      src={CORE_OBJECTIVES[5].image.src}
                      alt={CORE_OBJECTIVES[5].image.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, 240px"
                      className="object-cover"
                    />
                  </div>
                </article>
              </InstitutionalReveal>

              <InstitutionalReveal delay={0.08} className="lg:col-span-6">
                <article className="h-full rounded-2xl overflow-hidden bg-[#252B29] text-white grid sm:grid-cols-5 border border-[#C6A052]/30">
                  <div className="sm:col-span-2 relative min-h-[200px]">
                    <Image
                      src={CORE_OBJECTIVES[6].image.src}
                      alt={CORE_OBJECTIVES[6].image.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, 240px"
                      className="object-cover"
                    />
                  </div>
                  <div className="sm:col-span-3 p-7 sm:p-8 flex flex-col justify-between">
                    <div className="space-y-3">
                      <span className="inline-block text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-[#C6A052]/20 text-[#E9D8AE]">
                        07 • SPORTS &amp; CRICKET
                      </span>
                      <h3 className="font-display font-bold text-2xl text-white">
                        {CORE_OBJECTIVES[6].title}
                      </h3>
                      <p className="text-sm text-white/85 leading-relaxed">
                        {CORE_OBJECTIVES[6].summary}
                      </p>
                    </div>
                    <Link
                      href={CORE_OBJECTIVES[6].anchor}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#C6A052] hover:text-[#E9D8AE] mt-6"
                    >
                      <span>Explore More</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </InstitutionalReveal>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04 — OUR CHARITABLE FOCUS (Image-Led Editorial Mosaic)
      ===================================================================== */}
      <section className="py-16 sm:py-24 bg-[#123C32] text-white">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A052]">
                Our Charitable Focus
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] text-white mt-2 leading-tight">
                Working Across Multiple Areas of Social Development
              </h2>
            </div>
            <Link
              href="/charity-services"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#E9D8AE] hover:text-white shrink-0"
            >
              <span>View Full Charity Directory</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CHARITABLE_FOCUS_AREAS.map((area, index) => {
              const isTall = index === 0 || index === 5;
              return (
                <InstitutionalReveal
                  key={area.title}
                  delay={index * 0.04}
                  className={isTall ? "lg:row-span-2" : ""}
                >
                  <Link
                    href={area.href}
                    className={`group relative block rounded-xl overflow-hidden border border-white/15 bg-[#0C2A23] ${
                      isTall ? "h-[300px] lg:h-full lg:min-h-[420px]" : "h-[240px] lg:h-[200px]"
                    }`}
                  >
                    <Image
                      src={area.image.src}
                      alt={area.image.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover opacity-65 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0C2A23] via-[#0C2A23]/45 to-transparent"
                    />
                    <div className="relative z-10 h-full p-5 flex flex-col justify-end">
                      <h3 className="font-display font-bold text-lg text-white group-hover:text-[#E9D8AE] transition-colors">
                        {area.title}
                      </h3>
                      <p className="text-xs text-white/80 mt-1.5 line-clamp-2 leading-relaxed">
                        {area.note}
                      </p>
                    </div>
                  </Link>
                </InstitutionalReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 05 — EDUCATION AND SKILL DEVELOPMENT
      ===================================================================== */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <InstitutionalReveal className="lg:col-span-6 order-2 lg:order-1">
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-7 relative h-[280px] sm:h-[360px] rounded-2xl overflow-hidden shadow-md">
                  <Image
                    src={REPRESENTATIVE_IMAGES.educationSkills.src}
                    alt={REPRESENTATIVE_IMAGES.educationSkills.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 60vw, 30vw"
                    className="object-cover"
                  />
                </div>
                <div className="col-span-5 relative h-[280px] sm:h-[360px] rounded-2xl overflow-hidden shadow-md mt-6">
                  <Image
                    src={REPRESENTATIVE_IMAGES.scienceInnovation.src}
                    alt={REPRESENTATIVE_IMAGES.scienceInnovation.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 40vw, 22vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <p className="text-xs text-[#252B29]/65 mt-3">
                Representative thematic visuals illustrating vocational learning and scientific curiosity.
              </p>
            </InstitutionalReveal>

            <InstitutionalReveal delay={0.1} className="lg:col-span-6 order-1 lg:order-2 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#087D58]">
                  Education &amp; Employability
                </span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#123C32] mt-2 leading-tight">
                  Creating Opportunities Through Education and Knowledge
                </h2>
              </div>

              <div className="space-y-4 text-[#252B29]/85 text-base leading-relaxed">
                <p>
                  Education is an important part of the foundation&apos;s objectives.
                </p>
                <p>
                  The foundation seeks to promote academic education, language learning, vocational
                  and skill development, cinema and media education, sports education, traditional
                  herbal knowledge and awareness relating to science, innovation, life sciences and
                  space research.
                </p>
                <p>
                  Its educational objectives also include employability development,
                  entrepreneurship awareness and livelihood opportunities.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 pt-1">
                {[
                  "Academic & Language Learning",
                  "Vocational & Skill Development",
                  "Cinema & Media Education",
                  "Employability & Entrepreneurship",
                  "Traditional Herbal Knowledge",
                  "Life Sciences & Space Awareness",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg bg-[#EAF0E9]/70 border border-[#087D58]/15 text-sm font-medium text-[#123C32]"
                  >
                    <BookOpen className="w-4 h-4 text-[#087D58] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/charity-services"
                  className="inline-flex items-center gap-2.5 min-h-[48px] px-6 py-3 rounded-md bg-[#123C32] text-white font-bold text-xs tracking-[0.08em] uppercase hover:bg-[#087D58] transition-colors"
                >
                  <span>EXPLORE CHARITY SERVICES</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </InstitutionalReveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 06 — ENVIRONMENT AND AGRICULTURE
      ===================================================================== */}
      <section className="relative py-20 sm:py-28 bg-[#0C2A23] text-white overflow-hidden">
        <Image
          src={REPRESENTATIVE_IMAGES.environmentAgriculture.src}
          alt={REPRESENTATIVE_IMAGES.environmentAgriculture.alt}
          fill
          loading="lazy"
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0C2A23] via-[#123C32]/88 to-[#123C32]/70"
        />

        <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <InstitutionalReveal className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A052]">
                Ecology &amp; Rural Progress
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] text-white leading-tight">
                Protecting Nature. Supporting Sustainable Growth.
              </h2>
              <p className="text-base sm:text-[17px] text-white/85 leading-relaxed">
                Environmental sustainability and agricultural development form important parts of
                the foundation&apos;s objectives.
              </p>
              <p className="text-base sm:text-[17px] text-white/85 leading-relaxed">
                The organisation seeks to promote conservation of natural resources, climate
                awareness, ecological balance, sustainable farming practices, agricultural
                development, rural advancement and farmer awareness.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                {[
                  "Forest Conservation",
                  "Sustainable Farming",
                  "Water & Natural Resources",
                  "Climate Awareness",
                  "Rural Advancement",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-3.5 py-1.5 rounded-full bg-white/10 border border-[#C6A052]/35 text-xs font-semibold text-[#E9D8AE]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </InstitutionalReveal>

            <InstitutionalReveal delay={0.12} className="lg:col-span-5">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 sm:p-8 space-y-5">
                <Leaf className="w-8 h-8 text-[#C6A052]" aria-hidden="true" />
                <h3 className="font-display font-bold text-xl text-white">
                  Ecological Balance &amp; Farmer Awareness
                </h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  Through educational outreach and community participation, the foundation aims to
                  encourage responsible stewardship of soil, water, biodiversity, and rural
                  livelihoods.
                </p>
                <Link
                  href="/charity-services#environmental-sustainability"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#E9D8AE] hover:text-white"
                >
                  <span>Explore Environmental &amp; Agricultural Objectives</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </InstitutionalReveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 07 — WOMEN WELFARE AND SOCIAL DEVELOPMENT
      ===================================================================== */}
      <section className="py-16 sm:py-24 bg-[#EAF0E9]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <InstitutionalReveal className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#087D58]">
                  Empowerment &amp; Public Health Awareness
                </span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#123C32] mt-2 leading-tight">
                  Encouraging Empowerment. Strengthening Communities.
                </h2>
              </div>

              <p className="text-base sm:text-[17px] text-[#252B29]/90 leading-relaxed">
                The foundation&apos;s social welfare objectives include women&apos;s welfare,
                entrepreneurship awareness programmes, self-employment awareness, innovation and
                community development.
              </p>

              <p className="text-base sm:text-[17px] text-[#252B29]/90 leading-relaxed">
                The organisation also aims to promote public awareness relating to sex education,
                AIDS awareness, alcohol de-addiction, anti-smoking and anti-drug initiatives.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-white rounded-xl p-5 border border-[#123C32]/10">
                  <h3 className="font-display font-bold text-base text-[#123C32] mb-2">
                    Women&apos;s Welfare &amp; Enterprise
                  </h3>
                  <p className="text-sm text-[#252B29]/80 leading-relaxed">
                    Encouraging entrepreneurship awareness, self-employment readiness, and inclusive
                    community participation.
                  </p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-[#123C32]/10">
                  <h3 className="font-display font-bold text-base text-[#123C32] mb-2">
                    Preventive Health &amp; Awareness
                  </h3>
                  <p className="text-sm text-[#252B29]/80 leading-relaxed">
                    Dignified public awareness on preventive healthcare, de-addiction, anti-smoking,
                    and anti-drug education.
                  </p>
                </div>
              </div>
            </InstitutionalReveal>

            <InstitutionalReveal delay={0.12} className="lg:col-span-6">
              <figure className="rounded-2xl overflow-hidden shadow-lg border border-[#123C32]/10 bg-white">
                <Image
                  src={REPRESENTATIVE_IMAGES.womenWelfare.src}
                  alt={REPRESENTATIVE_IMAGES.womenWelfare.alt}
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="w-full h-[320px] sm:h-[420px] object-cover"
                />
                <figcaption className="px-5 py-3 text-xs text-[#252B29]/75 bg-white border-t border-[#123C32]/10">
                  {REPRESENTATIVE_IMAGES.womenWelfare.caption}
                </figcaption>
              </figure>
            </InstitutionalReveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 08 — SPORTS AND CRICKET DEVELOPMENT
      ===================================================================== */}
      <section className="py-16 sm:py-24 bg-[#252B29] text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 w-96 h-96 rounded-full border border-[#C6A052]/20 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -right-10 -top-10 w-72 h-72 rounded-full border border-[#087D58]/30 pointer-events-none"
        />

        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <InstitutionalReveal className="lg:col-span-6">
              <figure className="rounded-2xl overflow-hidden border border-[#C6A052]/35 bg-[#123C32] shadow-2xl">
                <Image
                  src={REPRESENTATIVE_IMAGES.cricketDevelopment.src}
                  alt={REPRESENTATIVE_IMAGES.cricketDevelopment.alt}
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="w-full h-[320px] sm:h-[420px] object-cover"
                />
                <figcaption className="px-5 py-3 text-xs text-[#E9D8AE] bg-[#123C32] border-t border-[#C6A052]/30">
                  {REPRESENTATIVE_IMAGES.cricketDevelopment.caption}
                </figcaption>
              </figure>
            </InstitutionalReveal>

            <InstitutionalReveal delay={0.1} className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#C6A052]">
                <Trophy className="w-4 h-4" aria-hidden="true" />
                <span>Sports &amp; Cricket Development</span>
              </div>

              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white leading-tight">
                Encouraging Sporting Talent and Cricket Development
              </h2>

              <div className="space-y-4 text-white/85 text-base leading-relaxed">
                <p>
                  The foundation&apos;s objectives include promoting and developing cricket at
                  different levels through coaching, training programmes, tournaments, matches,
                  leagues and sporting events.
                </p>
                <p>
                  The objectives also include talent development, infrastructure, facilities for
                  players, coaches, officials and sports enthusiasts.
                </p>
                <p>
                  Its stated institutional objectives include developing formal relationships and
                  collaboration with recognised cricket organisations, including the Tamil Nadu
                  Cricket Association (TNCA), Board of Control for Cricket in India (BCCI),
                  International Cricket Council (ICC) and other recognised national and international
                  cricket bodies, subject to applicable laws.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-[#C6A052]/30 text-xs text-[#E9D8AE]/90 leading-relaxed">
                <strong className="text-[#C6A052]">Governance Clarification:</strong> References
                to TNCA, BCCI, and ICC reflect stated institutional objectives of Scavex Uplift
                India Foundation for future lawful collaboration and do not represent existing
                affiliation, endorsement, or recognition.
              </div>

              <Link
                href="/charity-services#sports-yoga-cricket"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#C6A052] hover:text-[#E9D8AE]"
              >
                <span>View Sports &amp; Cricket Objectives</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </InstitutionalReveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 09 — CULTURE AND SPIRITUAL HERITAGE
      ===================================================================== */}
      <section className="py-16 sm:py-24 bg-[#F8F7F2] border-y border-[#C6A052]/30">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <InstitutionalReveal className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#93712A]">
                  Heritage &amp; Traditional Knowledge
                </span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#123C32] mt-2 leading-tight">
                  Preserving Knowledge. Respecting Heritage. Supporting Traditions.
                </h2>
              </div>

              <p className="font-editorial italic text-2xl text-[#123C32]/90 leading-snug border-l-2 border-[#C6A052] pl-5">
                Rooted in respect for cultural continuity, traditional wisdom, and architectural
                heritage.
              </p>

              <div className="space-y-4 text-base text-[#252B29]/85 leading-relaxed">
                <p>
                  The foundation&apos;s objectives include encouraging knowledge relating to
                  astrology, spirituality, cultural sciences and traditional knowledge systems.
                </p>
                <p>
                  It also seeks to support temple construction, spiritual tours and the
                  preservation of cultural and spiritual heritage, subject to applicable laws.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                {[
                  "Indian Cultural Heritage",
                  "Traditional Knowledge Systems",
                  "Cultural Sciences & Astrology",
                  "Temple Architecture Support",
                  "Spiritual Tourism Awareness",
                ].map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-md bg-white border border-[#C6A052]/40 text-xs font-semibold text-[#123C32]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </InstitutionalReveal>

            <InstitutionalReveal delay={0.1} className="lg:col-span-6">
              <figure className="rounded-2xl overflow-hidden border-2 border-[#C6A052]/40 shadow-xl bg-white">
                <Image
                  src={REPRESENTATIVE_IMAGES.culturalHeritage.src}
                  alt={REPRESENTATIVE_IMAGES.culturalHeritage.alt}
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="w-full h-[320px] sm:h-[420px] object-cover"
                />
                <figcaption className="px-5 py-3 text-xs text-[#252B29]/75 bg-white">
                  {REPRESENTATIVE_IMAGES.culturalHeritage.caption}
                </figcaption>
              </figure>
            </InstitutionalReveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 10 — SCIENCE AND INNOVATION
      ===================================================================== */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#123C32] text-white overflow-hidden grid lg:grid-cols-12">
            <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-center space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E9D8AE]">
                <Microscope className="w-4 h-4 text-[#C6A052]" aria-hidden="true" />
                <span>Science &amp; Space Awareness</span>
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white leading-tight">
                Encouraging Curiosity, Innovation and Scientific Awareness
              </h2>
              <p className="text-base text-white/85 leading-relaxed">
                The foundation seeks to promote science, innovation, life sciences and space
                research awareness through educational initiatives, seminars, exposure programmes
                and knowledge-sharing activities.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2">
                {[
                  "Educational Seminars",
                  "Space Awareness Outreach",
                  "Life Sciences Education",
                  "Student Exposure Programmes",
                ].map((label) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 text-xs sm:text-sm text-[#E9D8AE]"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#C6A052] shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-[420px]">
              <Image
                src={REPRESENTATIVE_IMAGES.scienceInnovation.src}
                alt={REPRESENTATIVE_IMAGES.scienceInnovation.alt}
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 11 — HUMANITARIAN SUPPORT
      ===================================================================== */}
      <section className="py-16 sm:py-24 bg-[#EAF0E9]/65">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <InstitutionalReveal className="lg:col-span-6">
              <figure className="rounded-2xl overflow-hidden shadow-lg border border-[#123C32]/10 bg-white">
                <Image
                  src={REPRESENTATIVE_IMAGES.humanitarianSupport.src}
                  alt={REPRESENTATIVE_IMAGES.humanitarianSupport.alt}
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="w-full h-[300px] sm:h-[380px] object-cover"
                />
                <figcaption className="px-5 py-3 text-xs text-[#252B29]/75">
                  {REPRESENTATIVE_IMAGES.humanitarianSupport.caption}
                </figcaption>
              </figure>
            </InstitutionalReveal>

            <InstitutionalReveal delay={0.1} className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#087D58]">
                Humanitarian Preparedness &amp; Welfare
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#123C32] leading-tight">
                Standing Together for Communities in Need
              </h2>
              <p className="text-base sm:text-[17px] text-[#252B29]/85 leading-relaxed">
                The foundation&apos;s objectives include social welfare, community development and
                humanitarian relief activities, including assistance during natural disasters and
                emergencies.
              </p>
              <p className="text-sm text-[#252B29]/75 leading-relaxed">
                Through public participation, preparedness, and responsible coordination, the
                foundation aims to support communities facing hardship with compassion and
                accountability.
              </p>
              <div className="pt-2">
                <Link
                  href="/funds-and-donations"
                  className="inline-flex items-center gap-2.5 min-h-[48px] px-6 py-3 rounded-md bg-[#087D58] text-white font-bold text-xs tracking-[0.08em] uppercase hover:bg-[#123C32] transition-colors"
                >
                  <span>SUPPORT OUR MISSION</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </InstitutionalReveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 12 — TRANSPARENCY AND NON-PROFIT COMMITMENT
      ===================================================================== */}
      <section className="py-16 sm:py-24 bg-white border-t border-[#123C32]/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#087D58]">
              Governance &amp; Stewardship
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#123C32] mt-2 leading-tight">
              A Mission Focused on Social Benefit
            </h2>
            <p className="text-base sm:text-[17px] text-[#252B29]/85 mt-4 leading-relaxed">
              Scavex Uplift India Foundation is intended to carry out its activities in a
              non-profit and charitable manner, without a profit-earning motive. Income is to be
              applied towards achieving its stated charitable and organisational objectives, in
              accordance with applicable laws and governing requirements.
            </p>
          </div>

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
                <div
                  key={item.title}
                  className="p-6 rounded-xl bg-[#F8F7F2] border border-[#123C32]/10 space-y-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#123C32] text-[#E9D8AE] flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#123C32]">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#252B29]/80 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 13 — FINAL HOMEPAGE CTA
      ===================================================================== */}
      <section className="py-16 sm:py-24 bg-[#123C32] text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 dark-institutional-grid opacity-45 pointer-events-none"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#C6A052]">
            Participate &amp; Contribute
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
            Be a Part of Meaningful Change
          </h2>
          <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl mx-auto">
            Every contribution, partnership and act of participation can support the wider mission of
            education, community development, sustainability and public welfare. Explore the
            foundation&apos;s objectives, participate in its initiatives or contribute towards its
            charitable mission.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/funds-and-donations"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 py-3.5 rounded-md bg-[#C6A052] text-[#123C32] font-bold text-sm tracking-[0.08em] uppercase hover:bg-[#E9D8AE] transition-colors shadow-lg"
            >
              <span>MAKE A DONATION</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/join-with-us"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 py-3.5 rounded-md border border-white/35 bg-white/10 text-white font-bold text-sm tracking-[0.08em] uppercase hover:bg-white hover:text-[#123C32] transition-colors"
            >
              <span>JOIN WITH US</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
