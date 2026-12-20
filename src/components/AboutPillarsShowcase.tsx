"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BarChart2,
  BookOpen,
  HeartHandshake,
  HeartPulse,
  Landmark,
  Leaf,
  ShieldAlert,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import {
  ABOUT_PILLARS,
  CHARITY_CATEGORIES,
  REPRESENTATIVE_IMAGES,
} from "@/data/foundation";
import { InstitutionalReveal } from "./MotionPrimitives";

interface PillarVisualMeta {
  number: string;
  image: (typeof REPRESENTATIVE_IMAGES)[keyof typeof REPRESENTATIVE_IMAGES];
  secondaryImage?: (typeof REPRESENTATIVE_IMAGES)[keyof typeof REPRESENTATIVE_IMAGES];
  categoryIds: string[];
  donationPurpose: string;
  serviceAnchor: string;
  themeLabel: string;
  accentBg: string;
  accentBorder: string;
  icon: React.ComponentType<{ className?: string }>;
}

const PILLAR_VISUALS: Record<string, PillarVisualMeta> = {
  "01": {
    number: "01",
    image: REPRESENTATIVE_IMAGES.educationSkills,
    categoryIds: ["education-skill-development"],
    donationPurpose: "Education and Skill Development",
    serviceAnchor: "/charity-services#education-skill-development",
    themeLabel: "Knowledge & Vocational Pathways",
    accentBg: "bg-[#FAF6EC]",
    accentBorder: "border-[#C6A052]/40",
    icon: BookOpen,
  },
  "02": {
    number: "02",
    image: REPRESENTATIVE_IMAGES.humanitarianSupport,
    categoryIds: ["social-welfare-humanitarian", "civic-responsibility-political-awareness"],
    donationPurpose: "Social Welfare and Humanitarian Relief",
    serviceAnchor: "/charity-services#social-welfare-humanitarian",
    themeLabel: "Welfare, Civic Empowerment & Relief",
    accentBg: "bg-[#EAF0E9]/70",
    accentBorder: "border-[#087D58]/25",
    icon: HeartHandshake,
  },
  "03": {
    number: "03",
    image: REPRESENTATIVE_IMAGES.environmentAgriculture,
    categoryIds: ["environmental-sustainability", "agriculture-rural-development"],
    donationPurpose: "Environmental Sustainability",
    serviceAnchor: "/charity-services#environmental-sustainability",
    themeLabel: "Ecology & Sustainable Farming",
    accentBg: "bg-[#F8F7F2]",
    accentBorder: "border-[#123C32]/15",
    icon: Leaf,
  },
  "04": {
    number: "04",
    image: REPRESENTATIVE_IMAGES.womenWelfare,
    categoryIds: ["women-welfare-entrepreneurship"],
    donationPurpose: "Women Welfare",
    serviceAnchor: "/charity-services#women-welfare-entrepreneurship",
    themeLabel: "Empowerment & Enterprise",
    accentBg: "bg-[#FAF6EC]",
    accentBorder: "border-[#C6A052]/40",
    icon: Users,
  },
  "05": {
    number: "05",
    image: REPRESENTATIVE_IMAGES.healthcareWellbeing,
    categoryIds: ["healthcare-public-wellbeing"],
    donationPurpose: "Healthcare Awareness",
    serviceAnchor: "/charity-services#healthcare-public-wellbeing",
    themeLabel: "Preventive Health & Yoga",
    accentBg: "bg-[#EAF0E9]/70",
    accentBorder: "border-[#087D58]/25",
    icon: HeartPulse,
  },
  "06": {
    number: "06",
    image: REPRESENTATIVE_IMAGES.culturalHeritage,
    categoryIds: ["cultural-spiritual-heritage"],
    donationPurpose: "Cultural and Spiritual Heritage",
    serviceAnchor: "/charity-services#cultural-spiritual-heritage",
    themeLabel: "Heritage & Traditional Systems",
    accentBg: "bg-[#FAF6EC]",
    accentBorder: "border-[#C6A052]/45",
    icon: Landmark,
  },
  "07": {
    number: "07",
    image: REPRESENTATIVE_IMAGES.cricketDevelopment,
    secondaryImage: REPRESENTATIVE_IMAGES.scienceInnovation,
    categoryIds: [
      "sports-yoga-cricket",
      "cricket-institutional-collaboration",
      "science-innovation-research",
    ],
    donationPurpose: "Sports and Cricket Development",
    serviceAnchor: "/charity-services#sports-yoga-cricket",
    themeLabel: "Cricket, Sports & Space Science",
    accentBg: "bg-white",
    accentBorder: "border-[#123C32]/15",
    icon: Trophy,
  },
};

function getLinkedInitiatives(categoryIds: string[]): string[] {
  return CHARITY_CATEGORIES.filter((c) => categoryIds.includes(c.id)).flatMap(
    (c) => c.subcategories
  );
}

export function AboutPillarsShowcase() {
  const shouldReduceMotion = useReducedMotion();
  const totalCharterInitiatives = CHARITY_CATEGORIES.reduce(
    (sum, c) => sum + c.subcategories.length,
    0
  );

  const pillarStats = ABOUT_PILLARS.map((pillar) => {
    const meta = PILLAR_VISUALS[pillar.number];
    const initiatives = getLinkedInitiatives(meta.categoryIds);
    return {
      pillar,
      meta,
      initiatives,
      count: initiatives.length,
      pct: Math.round((initiatives.length / totalCharterInitiatives) * 100),
    };
  });

  const maxCount = Math.max(...pillarStats.map((p) => p.count));

  return (
    <div className="space-y-12">
      {/* Executive Strategic Comparison Chart across all 7 Pillars */}
      <InstitutionalReveal>
        <div className="rounded-3xl bg-white border border-[#123C32]/12 shadow-[0_18px_50px_rgba(18,60,50,0.06)] p-6 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#123C32]/10">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#EAF0E9] border border-[#087D58]/20 text-[#087D58] flex items-center justify-center shrink-0">
                <BarChart2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-[#123C32]">
                  Strategic Pillar Charter Distribution
                </h3>
                <p className="text-xs sm:text-sm text-[#252B29]/75">
                  Comparison of the {totalCharterInitiatives} stated initiatives mapped across our
                  7 organisational pillars — click any bar to jump to that pillar
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAF6EC] border border-[#C6A052]/40 text-xs font-bold text-[#8B6821] shrink-0">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>7 Pillars • {totalCharterInitiatives} Initiatives</span>
            </span>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-7 gap-3.5">
            {pillarStats.map(({ pillar, count, pct }, idx) => {
              const barPct = Math.max(24, Math.round((count / maxCount) * 100));
              return (
                <a
                  key={pillar.number}
                  href={`#pillar-${pillar.number}`}
                  className="group rounded-2xl bg-[#F8F7F2] hover:bg-[#EAF0E9]/80 border border-[#123C32]/10 hover:border-[#087D58]/40 p-4 flex flex-col justify-between gap-4 transition-all"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-[#087D58]">
                        P{pillar.number}
                      </span>
                      <span className="text-[11px] font-bold text-[#8B6821]">{pct}%</span>
                    </div>
                    <p className="font-display font-bold text-xs text-[#123C32] leading-snug line-clamp-2 group-hover:text-[#087D58]">
                      {pillar.title}
                    </p>
                  </div>

                  <div className="space-y-2">
                    {/* Vertical visual bar on desktop, horizontal bar feel */}
                    <div className="h-20 w-full rounded-xl bg-white border border-[#123C32]/10 p-1.5 flex items-end">
                      {shouldReduceMotion ? (
                        <div
                          style={{ height: `${barPct}%` }}
                          className="w-full rounded-lg bg-gradient-to-t from-[#123C32] via-[#087D58] to-[#C6A052]"
                        />
                      ) : (
                        <motion.div
                          initial={{ height: 0 }}
                          whileInView={{ height: `${barPct}%` }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{
                            duration: 0.6,
                            delay: idx * 0.05,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="w-full rounded-lg bg-gradient-to-t from-[#123C32] via-[#087D58] to-[#C6A052]"
                        />
                      )}
                    </div>
                    <p className="text-[11px] font-mono font-bold text-center text-[#123C32]">
                      {count} Initiatives
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </InstitutionalReveal>

      {/* Seven Luxury Editorial Pillar Spreads */}
      <div className="space-y-10">
        {pillarStats.map(({ pillar, meta, initiatives, count, pct }, index) => {
          const Icon = meta.icon;
          const reverseLayout = index % 2 === 1;
          const ringRadius = 28;
          const ringCircumference = 2 * Math.PI * ringRadius;
          const ringDash = (pct / 100) * ringCircumference;

          return (
            <InstitutionalReveal key={pillar.number} delay={0.04}>
              <article
                id={`pillar-${pillar.number}`}
                className={`rounded-3xl bg-white border ${meta.accentBorder} shadow-[0_16px_48px_rgba(18,60,50,0.06)] overflow-hidden scroll-mt-28`}
              >
                {/* Top Metallic Emerald-Gold Gradient Hairline */}
                <div
                  aria-hidden="true"
                  className="h-1.5 w-full bg-gradient-to-r from-[#123C32] via-[#087D58] to-[#C6A052]"
                />

                {/* Editorial Header Banner inside Pillar */}
                <div
                  className={`px-6 py-6 sm:px-10 sm:py-7 ${meta.accentBg} border-b border-[#123C32]/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6`}
                >
                  <div className="flex items-start sm:items-center gap-4 sm:gap-6">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white border border-[#C6A052]/50 shadow-sm flex items-center justify-center text-[#087D58] shrink-0">
                      <Icon className="w-7 h-7" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold px-3 py-0.5 rounded-full bg-[#123C32] text-[#E9D8AE]">
                          PILLAR {pillar.number}
                        </span>
                        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#087D58]">
                          {meta.themeLabel}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#123C32]">
                        {pillar.title}
                      </h3>
                    </div>
                  </div>

                  {/* SVG Charter Share Ring Metric */}
                  <div className="flex items-center gap-4 bg-white/95 rounded-2xl px-4 py-2.5 border border-[#123C32]/12 shadow-2xs self-start lg:self-auto">
                    <svg
                      viewBox="0 0 72 72"
                      className="w-14 h-14 shrink-0"
                      role="img"
                      aria-label={`Pillar ${pillar.number} represents ${pct}% of the foundation's ${totalCharterInitiatives} focus initiatives`}
                    >
                      <circle
                        cx="36"
                        cy="36"
                        r={ringRadius}
                        fill="none"
                        stroke="#EAF0E9"
                        strokeWidth="6"
                      />
                      <circle
                        cx="36"
                        cy="36"
                        r={ringRadius}
                        fill="none"
                        stroke="#087D58"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={`${ringDash} ${ringCircumference}`}
                        transform="rotate(-90 36 36)"
                      />
                      <text
                        x="36"
                        y="40"
                        textAnchor="middle"
                        fill="#123C32"
                        fontSize="13"
                        fontWeight="800"
                      >
                        {pct}%
                      </text>
                    </svg>
                    <div className="text-xs">
                      <p className="font-bold text-[#123C32]">
                        {count} Focus Initiatives
                      </p>
                      <p className="text-[#252B29]/70">
                        {pillar.objectives.length} Core Objectives
                      </p>
                    </div>
                  </div>
                </div>

                {/* Main Asymmetric 12-Column Visual & Content Body */}
                <div className="p-6 sm:p-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  {/* Photography + Visual Meter Column */}
                  <div className={`lg:col-span-5 space-y-5 ${reverseLayout ? "lg:order-2" : ""}`}>
                    {meta.secondaryImage ? (
                      <div className="grid grid-cols-12 gap-3">
                        <figure className="col-span-12 rounded-2xl overflow-hidden bg-[#F8F7F2] p-2 border border-[#123C32]/12 shadow-sm">
                          <div className="relative h-56 sm:h-64 rounded-xl overflow-hidden">
                            <Image
                              src={meta.image.src}
                              alt={meta.image.alt}
                              fill
                              loading="lazy"
                              sizes="(max-width: 1024px) 100vw, 40vw"
                              className="object-cover"
                            />
                          </div>
                          <figcaption className="px-2 pt-2 text-[11px] text-[#252B29]/70">
                            {meta.image.caption}
                          </figcaption>
                        </figure>
                        <figure className="col-span-12 rounded-2xl overflow-hidden bg-[#F8F7F2] p-2 border border-[#123C32]/12 shadow-sm">
                          <div className="relative h-44 sm:h-48 rounded-xl overflow-hidden">
                            <Image
                              src={meta.secondaryImage.src}
                              alt={meta.secondaryImage.alt}
                              fill
                              loading="lazy"
                              sizes="(max-width: 1024px) 100vw, 40vw"
                              className="object-cover"
                            />
                          </div>
                          <figcaption className="px-2 pt-2 text-[11px] text-[#252B29]/70">
                            {meta.secondaryImage.caption}
                          </figcaption>
                        </figure>
                      </div>
                    ) : (
                      <figure className="rounded-2xl overflow-hidden bg-[#F8F7F2] p-2 border border-[#123C32]/12 shadow-sm">
                        <div className="relative h-64 sm:h-80 rounded-xl overflow-hidden">
                          <Image
                            src={meta.image.src}
                            alt={meta.image.alt}
                            fill
                            loading="lazy"
                            sizes="(max-width: 1024px) 100vw, 40vw"
                            className="object-cover"
                          />
                        </div>
                        <figcaption className="px-2 pt-2.5 pb-1 text-[11px] text-[#252B29]/70">
                          {meta.image.caption}
                        </figcaption>
                      </figure>
                    )}

                    {/* Mini Scope Summary Graphic */}
                    <div className="rounded-2xl bg-[#F8F7F2] border border-[#123C32]/10 p-4 space-y-2.5">
                      <div className="flex items-center justify-between text-xs font-bold text-[#123C32]">
                        <span>Charter Scope Coverage</span>
                        <span className="font-mono text-[#087D58]">
                          {count} / {totalCharterInitiatives} Areas
                        </span>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-white border border-[#123C32]/10 overflow-hidden">
                        <div
                          style={{ width: `${Math.max(pct, 8)}%` }}
                          className="h-full rounded-full bg-gradient-to-r from-[#123C32] via-[#087D58] to-[#C6A052]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Narrative, Numbered Objective Tiles & Linked Initiatives */}
                  <div className={`lg:col-span-7 space-y-6 ${reverseLayout ? "lg:order-1" : ""}`}>
                    <p className="font-editorial italic text-xl sm:text-2xl text-[#123C32] border-l-2 border-[#C6A052] pl-4 leading-snug">
                      {pillar.summary}
                    </p>

                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#087D58]">
                        Stated Objectives
                      </h4>
                      <div className="grid sm:grid-cols-1 gap-3">
                        {pillar.objectives.map((obj, oIdx) => (
                          <div
                            key={obj}
                            className="p-4 rounded-2xl bg-[#F8F7F2] border border-[#123C32]/10 flex items-start gap-4 hover:bg-white hover:border-[#087D58]/30 transition-colors"
                          >
                            <span className="w-8 h-8 rounded-lg bg-white border border-[#C6A052]/50 font-mono text-xs font-bold text-[#123C32] flex items-center justify-center shrink-0 shadow-2xs">
                              {String(oIdx + 1).padStart(2, "0")}
                            </span>
                            <p className="text-sm sm:text-base text-[#252B29]/90 leading-relaxed pt-0.5">
                              {obj}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Linked Directory Initiatives Tag Cloud */}
                    <div className="space-y-2.5 pt-2 border-t border-[#123C32]/10">
                      <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#8B6821]">
                        Mapped Charity Service Focus Areas ({count})
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {initiatives.map((item) => (
                          <span
                            key={item}
                            className="px-3 py-1.5 rounded-lg bg-white border border-[#123C32]/12 text-xs font-medium text-[#123C32]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    {pillar.number === "07" && (
                      <div className="p-4 rounded-xl bg-[#FAF6EC] border border-[#C6A052]/50 flex items-start gap-3 text-xs text-[#252B29]/85 leading-relaxed">
                        <ShieldAlert
                          className="w-4 h-4 text-[#93712A] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>
                          <strong>Institutional Compliance Note:</strong> References to TNCA, BCCI,
                          and ICC reflect stated institutional objectives for future lawful
                          collaboration, subject to applicable laws and formal approvals, and do not
                          imply existing affiliation or endorsement.
                        </span>
                      </div>
                    )}

                    {/* Action Bar */}
                    <div className="flex flex-wrap gap-3 pt-2">
                      <Link
                        href={`/funds-and-donations?purpose=${encodeURIComponent(
                          meta.donationPurpose
                        )}#donation-form`}
                        className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white text-xs font-bold uppercase tracking-wider hover:opacity-95 transition-opacity shadow-sm"
                      >
                        <HeartHandshake className="w-4 h-4 text-[#E9D8AE]" aria-hidden="true" />
                        <span>Support Pillar {pillar.number}</span>
                      </Link>
                      <Link
                        href={meta.serviceAnchor}
                        className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-white border border-[#123C32]/20 text-[#123C32] text-xs font-bold uppercase tracking-wider hover:bg-[#EAF0E9] transition-colors"
                      >
                        <span>Explore Services</span>
                        <ArrowRight className="w-4 h-4 text-[#087D58]" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </InstitutionalReveal>
          );
        })}
      </div>
    </div>
  );
}
