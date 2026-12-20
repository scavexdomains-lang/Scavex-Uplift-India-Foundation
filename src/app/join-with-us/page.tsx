import React from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";
import { REPRESENTATIVE_IMAGES } from "@/data/foundation";
import { VolunteerForm } from "@/components/VolunteerForm";
import { HeroEntrance } from "@/components/MotionPrimitives";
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
      {/* Section 01 — Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-24 bg-[#123C32] text-white overflow-hidden">
        <Image
          src={REPRESENTATIVE_IMAGES.humanitarianSupport.src}
          alt={REPRESENTATIVE_IMAGES.humanitarianSupport.alt}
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
                Participation &amp; Volunteering
              </span>
            </HeroEntrance>
            <HeroEntrance delay={0.12}>
              <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-[52px] text-white leading-tight">
                Be Part of Something Meaningful
              </h1>
            </HeroEntrance>
            <HeroEntrance delay={0.2}>
              <div className="space-y-4 text-base sm:text-lg text-white/85 leading-relaxed max-w-3xl">
                <p>
                  Participate in the vision of Scavex Uplift India Foundation and contribute towards
                  education, environmental sustainability, community development, public awareness,
                  agriculture, cultural preservation and sports development.
                </p>
                <p>
                  Whether through volunteering, professional contribution, community participation or
                  institutional collaboration, individuals can express their interest in supporting
                  the foundation&apos;s charitable objectives.
                </p>
              </div>
            </HeroEntrance>
            <HeroEntrance delay={0.28}>
              <a
                href="#volunteer-form"
                className="inline-flex items-center gap-2.5 min-h-[50px] px-7 py-3 rounded-md bg-[#C6A052] text-[#123C32] font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#E9D8AE] transition-colors"
              >
                <span>BECOME A VOLUNTEER</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
            </HeroEntrance>
          </div>
        </div>
      </section>

      {/* Sections 02 & 03 */}
      <VolunteerForm />

      {/* Section 04 — Final CTA */}
      <section className="py-16 sm:py-20 bg-[#123C32] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            Your Time, Knowledge and Participation Can Make a Difference.
          </h2>
          <a
            href="#volunteer-form"
            className="inline-flex items-center gap-2.5 min-h-[50px] px-8 py-3 rounded-md bg-[#C6A052] text-[#123C32] font-bold text-sm uppercase tracking-wider hover:bg-[#E9D8AE] transition-colors"
          >
            <span>JOIN OUR INITIATIVE</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
