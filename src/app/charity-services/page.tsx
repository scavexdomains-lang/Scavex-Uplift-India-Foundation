import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HeartHandshake, Users, ShieldAlert } from "lucide-react";
import { CHARITY_CATEGORIES } from "@/data/foundation";
import {
  HeroEntrance,
  InstitutionalReveal,
  SectionHeadingBox,
} from "@/components/MotionPrimitives";
import { CharterScopeChart } from "@/components/InstitutionalCharts";
import { CharityServicesSearch } from "@/components/CharityServicesSearch";
import { Breadcrumbs } from "@/components/NavigationChrome";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Charity Services",
  description:
    "Comprehensive institutional directory of the charitable objectives of Scavex Uplift India Foundation across education, science awareness, environment, agriculture, women welfare, healthcare, humanitarian relief, cultural heritage, and cricket development.",
  path: "/charity-services",
});

export default function CharityServicesPage() {
  return (
    <div className="bg-white text-[#252B29]">
      {/* Light Hero Banner */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 light-mesh-hero border-b border-[#123C32]/10 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 light-institutional-grid opacity-70 pointer-events-none"
        />
        <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Charity Services", href: "/charity-services" },
            ]}
          />
          <SectionHeadingBox
            eyebrow="Institutional Service Directory"
            title="Charity Services & Development Objectives"
            description="Scavex Uplift India Foundation aims to promote social progress across ten structured charitable categories. Each area below reflects the organisation's stated objectives, which we seek to support through awareness, education, community participation, and lawful institutional collaboration."
            headingTag="h1"
            accent="emerald"
          />

          <CharityServicesSearch />

          {/* Quick Category Anchor Strip */}
          <HeroEntrance delay={0.18}>
            <nav aria-label="Service Categories">
              <div className="flex flex-wrap gap-2">
                {CHARITY_CATEGORIES.map((cat) => (
                  <a
                    key={cat.id}
                    href={`#${cat.id}`}
                    className="px-3.5 py-2 rounded-lg bg-white hover:bg-[#EAF0E9] border border-[#123C32]/15 text-xs font-semibold text-[#123C32] shadow-2xs transition-colors"
                  >
                    <span className="text-[#087D58] font-mono mr-1.5">{cat.number}.</span>
                    {cat.title}
                  </a>
                ))}
              </div>
            </nav>
          </HeroEntrance>
        </div>
      </section>

      {/* Mandate Scope Visual Chart */}
      <section className="py-12 sm:py-16 bg-[#F8F7F2] border-b border-[#123C32]/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <CharterScopeChart />
        </div>
      </section>

      {/* Ten Distinct Light-Theme Category Sections */}
      <div>
        {CHARITY_CATEGORIES.map((cat, index) => {
          const donateHref = `/funds-and-donations?purpose=${encodeURIComponent(cat.donationCategory)}`;
          const joinHref = "/join-with-us";

          // Layout Variant 1: Editorial Split (Warm Ivory)
          if (cat.layoutVariant === "editorial-split") {
            const reverse = index % 2 !== 0;
            return (
              <section
                key={cat.id}
                id={cat.id}
                className="py-16 sm:py-24 bg-[#F8F7F2] border-b border-[#123C32]/10 scroll-mt-24"
              >
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                    <InstitutionalReveal
                      className={`lg:col-span-5 ${reverse ? "lg:order-2" : ""}`}
                    >
                      <figure className="rounded-3xl overflow-hidden bg-white p-2.5 border border-[#123C32]/12 shadow-md">
                        <div className="relative rounded-2xl overflow-hidden h-[250px] sm:h-[330px]">
                          <Image
                            src={cat.image.src}
                            alt={cat.image.alt}
                            fill
                            loading="lazy"
                            sizes="(max-width: 1024px) 100vw, 42vw"
                            className="object-cover"
                          />
                        </div>
                        <figcaption className="px-3 pt-3 pb-1 text-[11px] text-[#252B29]/70">
                          {cat.image.caption}
                        </figcaption>
                      </figure>
                    </InstitutionalReveal>

                    <InstitutionalReveal
                      delay={0.08}
                      className={`lg:col-span-7 space-y-6 ${reverse ? "lg:order-1" : ""}`}
                    >
                      <div className="rounded-2xl bg-white border border-[#123C32]/12 p-6 sm:p-7 shadow-2xs relative overflow-hidden">
                        <div
                          aria-hidden="true"
                          className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#087D58] to-[#C6A052]"
                        />
                        <span className="inline-block text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] mb-2">
                          CATEGORY {cat.number}
                        </span>
                        <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#123C32]">
                          {cat.title}
                        </h2>
                      </div>

                      <p className="text-base sm:text-lg text-[#252B29]/90 leading-relaxed">
                        {cat.description}
                      </p>
                      <p className="text-sm sm:text-base text-[#252B29]/75 leading-relaxed">
                        {cat.objectiveNote}
                      </p>

                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#087D58] mb-3">
                          Included Initiatives &amp; Subcategories
                        </h3>
                        <ul className="grid sm:grid-cols-2 gap-2.5">
                          {cat.subcategories.map((sub, idx) => (
                            <li
                              key={sub}
                              className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white border border-[#123C32]/10 text-sm font-medium text-[#123C32]"
                            >
                              <span className="text-xs font-mono text-[#087D58] font-bold">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <span>{sub}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap gap-3 pt-2">
                        <Link
                          href={donateHref}
                          className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-lg bg-[#123C32] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#087D58] transition-colors"
                        >
                          <HeartHandshake className="w-4 h-4 text-[#E9D8AE]" aria-hidden="true" />
                          <span>Support This Objective</span>
                        </Link>
                        <Link
                          href={joinHref}
                          className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-lg border border-[#123C32]/25 bg-white text-[#123C32] text-xs font-bold uppercase tracking-wider hover:bg-[#EAF0E9] transition-colors"
                        >
                          <Users className="w-4 h-4 text-[#087D58]" aria-hidden="true" />
                          <span>Join With Us</span>
                        </Link>
                      </div>
                    </InstitutionalReveal>
                  </div>
                </div>
              </section>
            );
          }

          // Layout Variant 2: Luminous Emerald & Gold Framed Spotlight (Light Theme!)
          if (cat.layoutVariant === "forest-spotlight") {
            return (
              <section
                key={cat.id}
                id={cat.id}
                className="py-16 sm:py-24 bg-gradient-to-br from-white via-[#EAF0E9]/65 to-[#FAF6EC]/60 border-b border-[#123C32]/10 scroll-mt-24"
              >
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                    <InstitutionalReveal className="lg:col-span-6 space-y-6">
                      <div className="rounded-2xl bg-white border border-[#087D58]/20 p-6 sm:p-7 shadow-sm relative overflow-hidden">
                        <div
                          aria-hidden="true"
                          className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#123C32] via-[#087D58] to-[#C6A052]"
                        />
                        <span className="inline-block text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-[#FAF6EC] border border-[#C6A052]/40 text-[#8B6821] mb-2">
                          CATEGORY {cat.number}
                        </span>
                        <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#123C32]">
                          {cat.title}
                        </h2>
                      </div>

                      <p className="text-base sm:text-lg text-[#252B29]/90 leading-relaxed">
                        {cat.description}
                      </p>
                      <p className="text-sm sm:text-base text-[#252B29]/75 leading-relaxed">
                        {cat.objectiveNote}
                      </p>

                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#087D58] mb-3">
                          Scope &amp; Subcategories
                        </h3>
                        <ul className="flex flex-wrap gap-2.5">
                          {cat.subcategories.map((sub) => (
                            <li
                              key={sub}
                              className="px-3.5 py-2 rounded-lg bg-white border border-[#123C32]/12 text-xs sm:text-sm font-medium text-[#123C32] shadow-2xs"
                            >
                              {sub}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap gap-3 pt-2">
                        <Link
                          href={donateHref}
                          className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#123C32] to-[#087D58] text-white text-xs font-bold uppercase tracking-wider hover:opacity-95 transition-opacity"
                        >
                          <HeartHandshake className="w-4 h-4 text-[#E9D8AE]" aria-hidden="true" />
                          <span>Contribute Towards Mission</span>
                        </Link>
                        <Link
                          href={joinHref}
                          className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-lg bg-white border border-[#123C32]/25 text-[#123C32] text-xs font-bold uppercase tracking-wider hover:bg-[#F8F7F2] transition-colors"
                        >
                          <Users className="w-4 h-4 text-[#087D58]" aria-hidden="true" />
                          <span>Join With Us</span>
                        </Link>
                      </div>
                    </InstitutionalReveal>

                    <InstitutionalReveal delay={0.1} className="lg:col-span-6">
                      <figure className="rounded-3xl overflow-hidden bg-white p-2.5 border border-[#C6A052]/40 shadow-lg">
                        <div className="relative rounded-2xl overflow-hidden h-[270px] sm:h-[370px]">
                          <Image
                            src={cat.image.src}
                            alt={cat.image.alt}
                            fill
                            loading="lazy"
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                          />
                        </div>
                        <figcaption className="px-3 pt-3 pb-1 text-[11px] text-[#252B29]/70">
                          {cat.image.caption}
                        </figcaption>
                      </figure>
                    </InstitutionalReveal>
                  </div>
                </div>
              </section>
            );
          }

          // Layout Variant 3: Sage Feature Band
          if (cat.layoutVariant === "sage-feature") {
            return (
              <section
                key={cat.id}
                id={cat.id}
                className="py-16 sm:py-24 bg-[#EAF0E9] border-b border-[#087D58]/15 scroll-mt-24"
              >
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="rounded-3xl bg-white p-7 sm:p-11 lg:p-14 border border-[#087D58]/15 shadow-sm">
                    <div className="grid lg:grid-cols-12 gap-10 items-center">
                      <div className="lg:col-span-7 space-y-5">
                        <span className="inline-block text-xs font-mono font-bold px-3 py-1 rounded-full bg-[#EAF0E9] text-[#087D58]">
                          CATEGORY {cat.number}
                        </span>
                        <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#123C32]">
                          {cat.title}
                        </h2>
                        <p className="text-base sm:text-lg text-[#252B29]/90 leading-relaxed">
                          {cat.description}
                        </p>
                        <p className="text-sm sm:text-base text-[#252B29]/75 leading-relaxed">
                          {cat.objectiveNote}
                        </p>
                      </div>
                      <div className="lg:col-span-5">
                        <figure className="rounded-2xl overflow-hidden border border-[#123C32]/10 bg-[#F8F7F2] p-2">
                          <div className="relative rounded-xl overflow-hidden h-[220px] sm:h-[260px]">
                            <Image
                              src={cat.image.src}
                              alt={cat.image.alt}
                              fill
                              loading="lazy"
                              sizes="(max-width: 1024px) 100vw, 40vw"
                              className="object-cover"
                            />
                          </div>
                          <figcaption className="px-2 pt-2 text-[11px] text-[#252B29]/70">
                            {cat.image.caption}
                          </figcaption>
                        </figure>
                      </div>
                    </div>

                    <div className="mt-8 pt-8 border-t border-[#123C32]/10">
                      <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#087D58] mb-4">
                        Subcategories &amp; Focus Areas
                      </h3>
                      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {cat.subcategories.map((sub) => (
                          <li
                            key={sub}
                            className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#EAF0E9]/65 text-sm font-medium text-[#123C32]"
                          >
                            <span
                              className="w-2 h-2 rounded-full bg-[#087D58] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{sub}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-3">
                      <Link
                        href={donateHref}
                        className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-lg bg-[#087D58] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#123C32] transition-colors"
                      >
                        <HeartHandshake className="w-4 h-4" aria-hidden="true" />
                        <span>Donate to Support</span>
                      </Link>
                      <Link
                        href={joinHref}
                        className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-lg border border-[#123C32]/25 text-[#123C32] text-xs font-bold uppercase tracking-wider hover:bg-[#F8F7F2] transition-colors"
                      >
                        <Users className="w-4 h-4" aria-hidden="true" />
                        <span>Join With Us</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </section>
            );
          }

          // Layout Variant 4: Heritage Panel (Gold & Champagne Accent)
          if (cat.layoutVariant === "heritage-panel") {
            return (
              <section
                key={cat.id}
                id={cat.id}
                className="py-16 sm:py-24 bg-gradient-to-b from-[#FAF6EC] to-[#F8F7F2] border-b border-[#C6A052]/35 scroll-mt-24"
              >
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="grid lg:grid-cols-12 gap-10 items-center">
                    <InstitutionalReveal className="lg:col-span-5">
                      <figure className="rounded-3xl overflow-hidden bg-white p-2.5 border-2 border-[#C6A052]/45 shadow-lg">
                        <div className="relative rounded-2xl overflow-hidden h-[280px] sm:h-[360px]">
                          <Image
                            src={cat.image.src}
                            alt={cat.image.alt}
                            fill
                            loading="lazy"
                            sizes="(max-width: 1024px) 100vw, 42vw"
                            className="object-cover"
                          />
                        </div>
                        <figcaption className="px-3 pt-3 pb-1 text-[11px] text-[#252B29]/70">
                          {cat.image.caption}
                        </figcaption>
                      </figure>
                    </InstitutionalReveal>

                    <InstitutionalReveal delay={0.1} className="lg:col-span-7 space-y-5">
                      <div className="rounded-2xl bg-white border border-[#C6A052]/40 p-6 shadow-2xs relative overflow-hidden">
                        <div
                          aria-hidden="true"
                          className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C6A052] to-[#087D58]"
                        />
                        <span className="inline-block text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-[#FAF6EC] text-[#8B6821] mb-2">
                          CATEGORY {cat.number}
                        </span>
                        <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#123C32]">
                          {cat.title}
                        </h2>
                      </div>

                      <p className="font-editorial italic text-xl text-[#123C32]/90 border-l-2 border-[#C6A052] pl-4">
                        {cat.description}
                      </p>
                      <p className="text-sm sm:text-base text-[#252B29]/80 leading-relaxed">
                        {cat.objectiveNote}
                      </p>

                      <ul className="grid sm:grid-cols-2 gap-2.5 pt-2">
                        {cat.subcategories.map((sub) => (
                          <li
                            key={sub}
                            className="px-4 py-2.5 rounded-xl bg-white border border-[#C6A052]/40 text-sm font-medium text-[#123C32]"
                          >
                            {sub}
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-3 pt-3">
                        <Link
                          href={donateHref}
                          className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-lg bg-[#123C32] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#087D58] transition-colors"
                        >
                          <HeartHandshake className="w-4 h-4 text-[#E9D8AE]" aria-hidden="true" />
                          <span>Support Cultural Preservation</span>
                        </Link>
                        <Link
                          href={joinHref}
                          className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-lg border border-[#93712A]/40 bg-white text-[#123C32] text-xs font-bold uppercase tracking-wider hover:bg-[#F8F7F2] transition-colors"
                        >
                          <Users className="w-4 h-4 text-[#8B6821]" aria-hidden="true" />
                          <span>Join With Us</span>
                        </Link>
                      </div>
                    </InstitutionalReveal>
                  </div>
                </div>
              </section>
            );
          }

          // Layout Variant 5: Pure White Architectural Grid
          return (
            <section
              key={cat.id}
              id={cat.id}
              className="py-16 sm:py-24 bg-white border-b border-[#123C32]/10 scroll-mt-24"
            >
              <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-12 gap-10 items-start">
                  <div className="lg:col-span-5 space-y-5">
                    <div className="rounded-2xl bg-[#F8F7F2] border border-[#123C32]/12 p-6 relative overflow-hidden">
                      <div
                        aria-hidden="true"
                        className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#087D58] to-[#123C32]"
                      />
                      <span className="inline-block text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-white text-[#087D58] border border-[#087D58]/20 mb-2">
                        CATEGORY {cat.number}
                      </span>
                      <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#123C32]">
                        {cat.title}
                      </h2>
                    </div>

                    <p className="text-base text-[#252B29]/90 leading-relaxed">{cat.description}</p>

                    {cat.id === "cricket-institutional-collaboration" ? (
                      <div className="p-4 rounded-xl bg-[#FAF6EC] border border-[#C6A052]/50 flex items-start gap-3">
                        <ShieldAlert
                          className="w-5 h-5 text-[#93712A] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <p className="text-xs sm:text-sm text-[#252B29]/85 leading-relaxed">
                          {cat.objectiveNote}
                        </p>
                      </div>
                    ) : (
                      <p className="text-sm text-[#252B29]/75 leading-relaxed">
                        {cat.objectiveNote}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-3 pt-2">
                      <Link
                        href={donateHref}
                        className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-lg bg-[#123C32] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#087D58] transition-colors"
                      >
                        <HeartHandshake className="w-4 h-4 text-[#E9D8AE]" aria-hidden="true" />
                        <span>Support Mission</span>
                      </Link>
                      <Link
                        href={joinHref}
                        className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-lg border border-[#123C32]/25 text-[#123C32] text-xs font-bold uppercase tracking-wider hover:bg-[#F8F7F2] transition-colors"
                      >
                        <Users className="w-4 h-4 text-[#087D58]" aria-hidden="true" />
                        <span>Join With Us</span>
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-7 space-y-6">
                    <div className="rounded-2xl overflow-hidden border border-[#123C32]/10 bg-[#F8F7F2] p-2">
                      <div className="relative h-52 sm:h-60 rounded-xl overflow-hidden">
                        <Image
                          src={cat.image.src}
                          alt={cat.image.alt}
                          fill
                          loading="lazy"
                          sizes="(max-width: 1024px) 100vw, 55vw"
                          className="object-cover"
                        />
                      </div>
                      <p className="px-2 pt-2 text-xs text-[#252B29]/70">{cat.image.caption}</p>
                    </div>

                    <ul className="grid sm:grid-cols-2 gap-3">
                      {cat.subcategories.map((sub, idx) => (
                        <li
                          key={sub}
                          className="p-4 rounded-xl bg-[#F8F7F2] border border-[#123C32]/10 flex items-start gap-3"
                        >
                          <span className="text-xs font-mono font-bold text-[#087D58] mt-0.5">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="text-sm font-semibold text-[#123C32]">{sub}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Luminous Bottom Action Banner */}
      <section className="py-16 bg-[#F8F7F2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-white border border-[#C6A052]/40 p-8 sm:p-12 text-center space-y-5 shadow-md">
            <h2 className="font-display font-bold text-3xl text-[#123C32]">
              Support These Charitable Objectives
            </h2>
            <p className="text-[#252B29]/80 text-base max-w-2xl mx-auto">
              Contribute voluntarily towards the foundation&apos;s mission or express your interest
              to participate as a volunteer or contributor.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                href="/funds-and-donations"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-sm uppercase tracking-wider hover:opacity-95 transition-opacity"
              >
                <span>Make a Contribution</span>
                <ArrowRight className="w-4 h-4 text-[#E9D8AE]" aria-hidden="true" />
              </Link>
              <Link
                href="/join-with-us"
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[50px] px-7 py-3 rounded-xl bg-white border-2 border-[#123C32]/20 text-[#123C32] font-bold text-sm uppercase tracking-wider hover:bg-[#EAF0E9] transition-colors"
              >
                <span>Join With Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
