import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HeartHandshake, Users, ShieldAlert } from "lucide-react";
import { CHARITY_CATEGORIES, REPRESENTATIVE_IMAGES } from "@/data/foundation";
import { HeroEntrance, InstitutionalReveal } from "@/components/MotionPrimitives";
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
      {/* Hero Banner */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-24 bg-[#123C32] text-white overflow-hidden">
        <Image
          src={REPRESENTATIVE_IMAGES.heroCommunity.src}
          alt={REPRESENTATIVE_IMAGES.heroCommunity.alt}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0C2A23]/90 via-[#123C32]/85 to-[#123C32]"
        />
        <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-6">
            <HeroEntrance delay={0.05}>
              <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#C6A052]">
                Institutional Service Directory
              </span>
            </HeroEntrance>
            <HeroEntrance delay={0.12}>
              <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-[52px] text-white leading-tight">
                Charity Services &amp; Development Objectives
              </h1>
            </HeroEntrance>
            <HeroEntrance delay={0.2}>
              <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-3xl">
                Scavex Uplift India Foundation aims to promote social progress across ten structured
                charitable categories. Each area below reflects the organisation&apos;s stated
                objectives, which we seek to support through awareness, education, community
                participation, and lawful institutional collaboration.
              </p>
            </HeroEntrance>

            {/* Quick Category Anchor Strip */}
            <HeroEntrance delay={0.26}>
              <nav aria-label="Service Categories" className="pt-4">
                <div className="flex flex-wrap gap-2">
                  {CHARITY_CATEGORIES.map((cat) => (
                    <a
                      key={cat.id}
                      href={`#${cat.id}`}
                      className="px-3 py-1.5 rounded-md bg-white/10 hover:bg-[#C6A052] hover:text-[#123C32] border border-white/20 text-xs font-medium text-white transition-colors"
                    >
                      {cat.number}. {cat.title}
                    </a>
                  ))}
                </div>
              </nav>
            </HeroEntrance>
          </div>
        </div>
      </section>

      {/* Ten Distinct Category Sections */}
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
                      <figure className="rounded-2xl overflow-hidden shadow-lg border border-[#123C32]/10 bg-white">
                        <Image
                          src={cat.image.src}
                          alt={cat.image.alt}
                          width={1200}
                          height={900}
                          loading="lazy"
                          className="w-full h-[260px] sm:h-[340px] object-cover"
                        />
                        <figcaption className="px-4 py-2.5 text-[11px] text-[#252B29]/70 bg-white border-t border-[#123C32]/10">
                          {cat.image.caption}
                        </figcaption>
                      </figure>
                    </InstitutionalReveal>

                    <InstitutionalReveal
                      delay={0.08}
                      className={`lg:col-span-7 space-y-6 ${reverse ? "lg:order-1" : ""}`}
                    >
                      <div className="space-y-2">
                        <span className="inline-block text-xs font-mono font-bold px-2.5 py-1 rounded bg-[#123C32] text-[#E9D8AE]">
                          CATEGORY {cat.number}
                        </span>
                        <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#123C32]">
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
                              className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-white border border-[#123C32]/10 text-sm font-medium text-[#123C32]"
                            >
                              <span className="text-xs font-mono text-[#C6A052] font-bold">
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
                          className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-md bg-[#123C32] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#087D58] transition-colors"
                        >
                          <HeartHandshake className="w-4 h-4" aria-hidden="true" />
                          <span>Support This Objective</span>
                        </Link>
                        <Link
                          href={joinHref}
                          className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-md border border-[#123C32]/25 bg-white text-[#123C32] text-xs font-bold uppercase tracking-wider hover:bg-[#EAF0E9] transition-colors"
                        >
                          <Users className="w-4 h-4" aria-hidden="true" />
                          <span>Join With Us</span>
                        </Link>
                      </div>
                    </InstitutionalReveal>
                  </div>
                </div>
              </section>
            );
          }

          // Layout Variant 2: Forest Spotlight (Deep Forest Green Dark Band)
          if (cat.layoutVariant === "forest-spotlight") {
            return (
              <section
                key={cat.id}
                id={cat.id}
                className="py-16 sm:py-24 bg-[#123C32] text-white border-b border-[#C6A052]/25 scroll-mt-24"
              >
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                    <InstitutionalReveal className="lg:col-span-6 space-y-6">
                      <div className="space-y-2">
                        <span className="inline-block text-xs font-mono font-bold px-2.5 py-1 rounded bg-[#C6A052] text-[#123C32]">
                          CATEGORY {cat.number}
                        </span>
                        <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
                          {cat.title}
                        </h2>
                      </div>
                      <p className="text-base sm:text-lg text-white/90 leading-relaxed">
                        {cat.description}
                      </p>
                      <p className="text-sm sm:text-base text-[#E9D8AE]/85 leading-relaxed">
                        {cat.objectiveNote}
                      </p>

                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A052] mb-3">
                          Scope &amp; Subcategories
                        </h3>
                        <ul className="flex flex-wrap gap-2.5">
                          {cat.subcategories.map((sub) => (
                            <li
                              key={sub}
                              className="px-3.5 py-2 rounded-md bg-white/10 border border-white/15 text-xs sm:text-sm text-white"
                            >
                              {sub}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap gap-3 pt-2">
                        <Link
                          href={donateHref}
                          className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-md bg-[#C6A052] text-[#123C32] text-xs font-bold uppercase tracking-wider hover:bg-[#E9D8AE] transition-colors"
                        >
                          <HeartHandshake className="w-4 h-4" aria-hidden="true" />
                          <span>Contribute Towards Mission</span>
                        </Link>
                        <Link
                          href={joinHref}
                          className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-md border border-white/30 text-white text-xs font-bold uppercase tracking-wider hover:bg-white/10 transition-colors"
                        >
                          <Users className="w-4 h-4" aria-hidden="true" />
                          <span>Join With Us</span>
                        </Link>
                      </div>
                    </InstitutionalReveal>

                    <InstitutionalReveal delay={0.1} className="lg:col-span-6">
                      <figure className="rounded-2xl overflow-hidden border border-[#C6A052]/35 shadow-2xl bg-[#0C2A23]">
                        <Image
                          src={cat.image.src}
                          alt={cat.image.alt}
                          width={1200}
                          height={900}
                          loading="lazy"
                          className="w-full h-[280px] sm:h-[380px] object-cover"
                        />
                        <figcaption className="px-4 py-2.5 text-[11px] text-[#E9D8AE]/90 border-t border-[#C6A052]/25">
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
                        <span className="inline-block text-xs font-mono font-bold px-2.5 py-1 rounded bg-[#087D58] text-white">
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
                        <figure className="rounded-2xl overflow-hidden border border-[#123C32]/10">
                          <Image
                            src={cat.image.src}
                            alt={cat.image.alt}
                            width={1200}
                            height={900}
                            loading="lazy"
                            className="w-full h-[230px] sm:h-[270px] object-cover"
                          />
                          <figcaption className="px-4 py-2 text-[11px] text-[#252B29]/70 bg-[#F8F7F2]">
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
                        className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-md bg-[#087D58] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#123C32] transition-colors"
                      >
                        <HeartHandshake className="w-4 h-4" aria-hidden="true" />
                        <span>Donate to Support</span>
                      </Link>
                      <Link
                        href={joinHref}
                        className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-md border border-[#123C32]/25 text-[#123C32] text-xs font-bold uppercase tracking-wider hover:bg-[#F8F7F2] transition-colors"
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
                className="py-16 sm:py-24 bg-gradient-to-b from-[#F8F7F2] to-[#E9D8AE]/25 border-b border-[#C6A052]/35 scroll-mt-24"
              >
                <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="grid lg:grid-cols-12 gap-10 items-center">
                    <InstitutionalReveal className="lg:col-span-5">
                      <figure className="rounded-2xl overflow-hidden border-2 border-[#C6A052]/50 shadow-xl bg-white">
                        <Image
                          src={cat.image.src}
                          alt={cat.image.alt}
                          width={1200}
                          height={900}
                          loading="lazy"
                          className="w-full h-[290px] sm:h-[380px] object-cover"
                        />
                        <figcaption className="px-4 py-2.5 text-[11px] text-[#252B29]/70 bg-white">
                          {cat.image.caption}
                        </figcaption>
                      </figure>
                    </InstitutionalReveal>

                    <InstitutionalReveal delay={0.1} className="lg:col-span-7 space-y-5">
                      <span className="inline-block text-xs font-mono font-bold px-2.5 py-1 rounded bg-[#93712A] text-white">
                        CATEGORY {cat.number}
                      </span>
                      <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#123C32]">
                        {cat.title}
                      </h2>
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
                            className="px-4 py-2.5 rounded-lg bg-white border border-[#C6A052]/40 text-sm font-medium text-[#123C32]"
                          >
                            {sub}
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-3 pt-3">
                        <Link
                          href={donateHref}
                          className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-md bg-[#123C32] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#087D58] transition-colors"
                        >
                          <HeartHandshake className="w-4 h-4" aria-hidden="true" />
                          <span>Support Cultural Preservation</span>
                        </Link>
                        <Link
                          href={joinHref}
                          className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-md border border-[#93712A]/40 bg-white text-[#123C32] text-xs font-bold uppercase tracking-wider hover:bg-[#F8F7F2] transition-colors"
                        >
                          <Users className="w-4 h-4" aria-hidden="true" />
                          <span>Join With Us</span>
                        </Link>
                      </div>
                    </InstitutionalReveal>
                  </div>
                </div>
              </section>
            );
          }

          // Layout Variant 5: Ivory Grid (Clean Architectural Directory + Special Compliance Callout for Category 10)
          return (
            <section
              key={cat.id}
              id={cat.id}
              className="py-16 sm:py-24 bg-white border-b border-[#123C32]/10 scroll-mt-24"
            >
              <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-12 gap-10 items-start">
                  <div className="lg:col-span-5 space-y-5">
                    <span className="inline-block text-xs font-mono font-bold px-2.5 py-1 rounded bg-[#EAF0E9] text-[#123C32] border border-[#087D58]/20">
                      CATEGORY {cat.number}
                    </span>
                    <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#123C32]">
                      {cat.title}
                    </h2>
                    <p className="text-base text-[#252B29]/90 leading-relaxed">{cat.description}</p>

                    {cat.id === "cricket-institutional-collaboration" ? (
                      <div className="p-4 rounded-xl bg-[#F8F7F2] border border-[#C6A052]/50 flex items-start gap-3">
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
                        className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-md bg-[#123C32] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#087D58] transition-colors"
                      >
                        <HeartHandshake className="w-4 h-4" aria-hidden="true" />
                        <span>Support Mission</span>
                      </Link>
                      <Link
                        href={joinHref}
                        className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-md border border-[#123C32]/25 text-[#123C32] text-xs font-bold uppercase tracking-wider hover:bg-[#F8F7F2] transition-colors"
                      >
                        <Users className="w-4 h-4" aria-hidden="true" />
                        <span>Join With Us</span>
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-7 space-y-6">
                    <div className="relative h-56 sm:h-64 rounded-2xl overflow-hidden border border-[#123C32]/10">
                      <Image
                        src={cat.image.src}
                        alt={cat.image.alt}
                        fill
                        loading="lazy"
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        className="object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#123C32]/75 via-transparent to-transparent"
                      />
                      <p className="absolute bottom-3 left-4 right-4 text-xs text-[#E9D8AE]">
                        {cat.image.caption}
                      </p>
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

      {/* Bottom Action Banner */}
      <section className="py-16 bg-[#123C32] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <h2 className="font-display font-bold text-3xl text-white">
            Support These Charitable Objectives
          </h2>
          <p className="text-white/80 text-base">
            Contribute voluntarily towards the foundation&apos;s mission or express your interest to
            participate as a volunteer or contributor.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/funds-and-donations"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3 rounded-md bg-[#C6A052] text-[#123C32] font-bold text-sm uppercase tracking-wider hover:bg-[#E9D8AE] transition-colors"
            >
              <span>Make a Contribution</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/join-with-us"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3 rounded-md border border-white/30 text-white font-bold text-sm uppercase tracking-wider hover:bg-white/10 transition-colors"
            >
              <span>Join With Us</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
