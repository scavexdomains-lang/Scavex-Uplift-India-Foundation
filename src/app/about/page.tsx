import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, ShieldCheck, Target } from "lucide-react";
import { ABOUT_PILLARS } from "@/data/foundation";
import {
  HeroEntrance,
  InstitutionalReveal,
  SectionHeadingBox,
} from "@/components/MotionPrimitives";
import { PillarSynergyDiagram } from "@/components/InstitutionalCharts";
import { Breadcrumbs } from "@/components/NavigationChrome";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About",
  description:
    "Institutional profile, vision, mission, non-profit philosophy, and seven core organisational objective pillars of Scavex Uplift India Foundation.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="bg-white text-[#252B29]">
      {/* Section 01 — Light Institutional Hero */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 light-mesh-hero border-b border-[#123C32]/10 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 light-institutional-grid opacity-70 pointer-events-none"
        />
        <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "About", href: "/about" },
            ]}
          />
          <SectionHeadingBox
            eyebrow="Institutional Profile"
            title="About Scavex Uplift India Foundation"
            headingTag="h1"
            accent="emerald"
          />

          <HeroEntrance delay={0.14}>
            <div className="max-w-4xl rounded-2xl bg-white/90 border border-[#123C32]/10 p-6 sm:p-8 shadow-sm space-y-4 text-base sm:text-lg text-[#252B29]/85 leading-relaxed">
              <p>
                Scavex Uplift India Foundation is an organisation established with a broad
                social-development vision encompassing education, public awareness, environmental
                sustainability, agricultural advancement, cultural preservation, sports development
                and community welfare.
              </p>
              <p>
                Its objectives bring together multiple areas of social responsibility with the
                intention of supporting informed communities, encouraging individual development and
                promoting sustainable progress.
              </p>
            </div>
          </HeroEntrance>
        </div>
      </section>

      {/* Section 02 & 03 — Vision & Mission (Luminous Light Cards) */}
      <section className="py-16 sm:py-24 bg-[#F8F7F2] border-b border-[#123C32]/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Vision */}
            <InstitutionalReveal>
              <div className="h-full rounded-3xl bg-white p-8 sm:p-10 border border-[#123C32]/12 shadow-sm space-y-5 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#087D58] to-[#C6A052]"
                />
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-xs font-bold uppercase tracking-wider">
                  <Compass className="w-4 h-4" aria-hidden="true" />
                  <span>Our Vision</span>
                </div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#123C32] leading-snug">
                  A More Educated, Empowered and Sustainable Society
                </h2>
                <p className="text-base sm:text-[17px] text-[#252B29]/85 leading-relaxed">
                  To encourage a society in which individuals and communities have access to
                  educational opportunities, awareness, knowledge, sustainable development
                  initiatives and meaningful participation in social progress.
                </p>
              </div>
            </InstitutionalReveal>

            {/* Mission */}
            <InstitutionalReveal delay={0.1}>
              <div className="h-full rounded-3xl bg-gradient-to-br from-white via-[#FAF6EC] to-[#EAF0E9]/60 p-8 sm:p-10 border border-[#C6A052]/40 shadow-sm space-y-5 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C6A052] to-[#123C32]"
                />
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full bg-white border border-[#C6A052]/40 text-[#8B6821] text-xs font-bold uppercase tracking-wider">
                  <Target className="w-4 h-4" aria-hidden="true" />
                  <span>Our Mission</span>
                </div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#123C32] leading-snug">
                  Supporting Development Through Awareness and Participation
                </h2>
                <p className="text-base sm:text-[17px] text-[#252B29]/85 leading-relaxed">
                  To promote education, environmental conservation, agricultural development, social
                  welfare, women&apos;s empowerment, public health awareness, cultural preservation
                  and sports development through charitable and non-profit activities.
                </p>
              </div>
            </InstitutionalReveal>
          </div>
        </div>
      </section>

      {/* Section 04 — Our Organisational Objectives (Seven Institutional Pillars) */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeadingBox
            eyebrow="Seven Institutional Pillars"
            title="Our Organisational Objectives"
            description="The foundation's comprehensive charitable mandate is structured across seven interconnected pillars of social development."
            accent="gold"
          />

          <InstitutionalReveal>
            <PillarSynergyDiagram />
          </InstitutionalReveal>

          <div className="space-y-6">
            {ABOUT_PILLARS.map((pillar, index) => (
              <InstitutionalReveal key={pillar.number} delay={index * 0.04}>
                <article
                  className={`rounded-2xl p-7 sm:p-9 border transition-all hover:shadow-md ${
                    index % 2 === 0
                      ? "bg-[#F8F7F2] border-[#123C32]/12"
                      : "bg-white border-[#123C32]/15 shadow-sm"
                  }`}
                >
                  <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                    <div className="lg:col-span-5 space-y-3">
                      <span className="inline-block font-mono text-xs font-bold px-3 py-1 rounded-full bg-[#EAF0E9] border border-[#087D58]/20 text-[#087D58]">
                        PILLAR {pillar.number}
                      </span>
                      <h3 className="font-display font-bold text-2xl text-[#123C32]">
                        {pillar.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#252B29]/85 leading-relaxed">
                        {pillar.summary}
                      </p>
                    </div>
                    <div className="lg:col-span-7">
                      <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#087D58] mb-3">
                        Stated Objectives
                      </h4>
                      <ul className="space-y-2.5">
                        {pillar.objectives.map((obj) => (
                          <li
                            key={obj}
                            className="flex items-start gap-3 text-sm sm:text-base text-[#252B29]/85"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-[#087D58] shrink-0 mt-1"
                              aria-hidden="true"
                            />
                            <span>{obj}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </InstitutionalReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 05 — Non-Profit Philosophy */}
      <section className="py-16 sm:py-20 bg-[#EAF0E9] border-y border-[#087D58]/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <div className="w-12 h-12 rounded-full bg-white border border-[#C6A052]/50 text-[#087D58] flex items-center justify-center mx-auto shadow-sm">
            <ShieldCheck className="w-6 h-6" aria-hidden="true" />
          </div>
          <SectionHeadingBox
            eyebrow="Non-Profit Philosophy"
            title="Social Benefit Above Commercial Profit"
            description="The foundation's objectives are to be pursued on a non-profit and charitable basis. Income generated or received is intended to be applied towards the organisation's stated objects in accordance with applicable laws."
            align="center"
            accent="forest"
          />
        </div>
      </section>

      {/* Section 06 — Luminous Closing CTA */}
      <section className="py-16 sm:py-20 bg-[#F8F7F2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-white border border-[#C6A052]/40 p-8 sm:p-12 text-center space-y-6 shadow-md">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#123C32]">
              Together, We Can Build a Stronger Future.
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                href="/charity-services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3 rounded-xl bg-white border-2 border-[#123C32]/20 text-[#123C32] font-bold text-sm hover:bg-[#EAF0E9] transition-colors"
              >
                <span>Explore Charity Services</span>
                <ArrowRight className="w-4 h-4 text-[#087D58]" aria-hidden="true" />
              </Link>
              <Link
                href="/funds-and-donations"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-sm hover:opacity-95 transition-opacity shadow-sm"
              >
                <span>Support Our Mission</span>
                <ArrowRight className="w-4 h-4 text-[#E9D8AE]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
