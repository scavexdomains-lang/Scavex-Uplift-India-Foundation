import React from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { VolunteerForm } from "@/components/VolunteerForm";
import { HeroEntrance, SectionHeadingBox } from "@/components/MotionPrimitives";
import { Breadcrumbs } from "@/components/NavigationChrome";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Join With Us",
  description:
    "Express your interest in volunteering, professional contribution, education support, environmental initiatives, cricket development, or institutional collaboration with Scavex Uplift India Foundation.",
  path: "/join-with-us",
});

export default function JoinWithUsPage() {
  return (
    <div className="bg-white text-[#252B29]">
      {/* Section 01 — Luminous Light Hero */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 light-mesh-hero border-b border-[#123C32]/10 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 light-institutional-grid opacity-70 pointer-events-none"
        />
        <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Join With Us", href: "/join-with-us" },
            ]}
          />
          <SectionHeadingBox
            eyebrow="Participation & Volunteering"
            title="Be Part of Something Meaningful"
            headingTag="h1"
            accent="emerald"
          />

          <HeroEntrance delay={0.14}>
            <div className="max-w-3xl space-y-4 text-base sm:text-lg text-[#252B29]/85 leading-relaxed">
              <p>
                Participate in the vision of{" "}
                <span className="font-brand text-[0.82em] text-[#123C32]">
                  SCAVEX UPLIFT INDIA FOUNDATION
                </span>{" "}
                and contribute towards
                education, environmental sustainability, community development, public awareness,
                agriculture, cultural preservation and sports development.
              </p>
              <p>
                Whether through volunteering, professional contribution, community participation or
                institutional collaboration, individuals can express their interest in supporting the
                foundation&apos;s charitable objectives.
              </p>
              <div className="pt-2">
                <a
                  href="#volunteer-form"
                  className="inline-flex items-center gap-2.5 min-h-[50px] px-7 py-3 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-xs sm:text-sm uppercase tracking-wider hover:opacity-95 transition-opacity shadow-md"
                >
                  <span>BECOME A VOLUNTEER</span>
                  <ArrowDown className="w-4 h-4 text-[#E9D8AE]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </HeroEntrance>
        </div>
      </section>

      {/* Sections 02 & 03 */}
      <VolunteerForm />

      {/* Section 04 — Luminous Final CTA */}
      <section className="py-16 sm:py-20 bg-[#F8F7F2] border-t border-[#123C32]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-white border border-[#C6A052]/40 p-8 sm:p-12 text-center space-y-6 shadow-md">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#123C32]">
              Your Time, Knowledge and Participation Can Make a Difference.
            </h2>
            <a
              href="#volunteer-form"
              className="inline-flex items-center gap-2.5 min-h-[50px] px-8 py-3 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-sm uppercase tracking-wider hover:opacity-95 transition-opacity shadow-sm"
            >
              <span>JOIN OUR INITIATIVE</span>
              <ArrowRight className="w-4 h-4 text-[#E9D8AE]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
