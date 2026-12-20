"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  HeartHandshake,
  Landmark,
  Leaf,
  Microscope,
  ShieldAlert,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { CORE_OBJECTIVES, REPRESENTATIVE_IMAGES } from "@/data/foundation";

export function ObjectivesInteractiveExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const activeObj = CORE_OBJECTIVES[activeIndex];

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-start">
      {/* Left: 7 Crisp Selectable Objective Pills */}
      <div className="lg:col-span-5 space-y-2.5" role="tablist" aria-label="Core Foundation Objectives">
        {CORE_OBJECTIVES.map((obj, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={obj.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`objective-panel-${obj.id}`}
              onClick={() => setActiveIndex(idx)}
              className={`w-full text-left px-5 py-4 rounded-xl border transition-all flex items-center justify-between gap-4 ${
                isSelected
                  ? "bg-white border-[#087D58] shadow-[0_8px_24px_rgba(18,60,50,0.08)] ring-1 ring-[#087D58]/20"
                  : "bg-white/65 border-[#123C32]/10 hover:bg-white hover:border-[#123C32]/25"
              }`}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span
                  className={`shrink-0 w-9 h-9 rounded-lg font-mono text-xs font-bold flex items-center justify-center transition-colors ${
                    isSelected
                      ? "bg-[#123C32] text-[#E9D8AE]"
                      : "bg-[#EAF0E9] text-[#087D58]"
                  }`}
                >
                  {obj.number}
                </span>
                <span
                  className={`font-display font-bold text-sm sm:text-base truncate ${
                    isSelected ? "text-[#123C32]" : "text-[#252B29]/85"
                  }`}
                >
                  {obj.title}
                </span>
              </div>
              <ArrowRight
                className={`w-4 h-4 shrink-0 transition-transform ${
                  isSelected ? "text-[#087D58] translate-x-0.5" : "text-[#252B29]/35"
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      {/* Right: Luminous Preview Stage */}
      <div className="lg:col-span-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeObj.id}
            id={`objective-panel-${activeObj.id}`}
            role="tabpanel"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl bg-white border border-[#123C32]/12 shadow-[0_14px_44px_rgba(18,60,50,0.07)] overflow-hidden"
          >
            <div className="relative h-[240px] sm:h-[310px] bg-[#EAF0E9]">
              <Image
                src={activeObj.image.src}
                alt={activeObj.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm border border-[#C6A052]/40 text-[11px] font-bold uppercase tracking-wider text-[#123C32] shadow-sm">
                Objective {activeObj.number} of 07
              </span>
            </div>

            <div className="p-7 sm:p-9 space-y-4">
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#123C32]">
                {activeObj.title}
              </h3>
              <p className="text-base text-[#252B29]/85 leading-relaxed">
                {activeObj.summary}
              </p>
              <p className="text-xs text-[#252B29]/60">{activeObj.image.caption}</p>
              <div className="pt-3 border-t border-[#123C32]/10 flex flex-wrap items-center justify-between gap-4">
                <Link
                  href={activeObj.anchor}
                  className="inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 rounded-lg bg-[#123C32] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#087D58] transition-colors"
                >
                  <span>Explore More in Charity Services</span>
                  <ArrowRight className="w-4 h-4 text-[#E9D8AE]" aria-hidden="true" />
                </Link>
                <Link
                  href="/funds-and-donations"
                  className="text-xs font-bold uppercase tracking-wider text-[#087D58] hover:text-[#123C32] underline"
                >
                  Support This Objective
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

interface FocusDomain {
  id: string;
  label: string;
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  highlights: string[];
  image: (typeof REPRESENTATIVE_IMAGES)[keyof typeof REPRESENTATIVE_IMAGES];
  ctaLabel: string;
  ctaHref: string;
  complianceNote?: string;
  icon: React.ComponentType<{ className?: string }>;
}

const FOCUS_DOMAINS: FocusDomain[] = [
  {
    id: "education",
    label: "Education & Skills",
    eyebrow: "Education & Employability",
    heading: "Creating Opportunities Through Education and Knowledge",
    paragraphs: [
      "Education is an important part of the foundation's objectives. The foundation seeks to promote academic education, language learning, vocational and skill development, cinema and media education, sports education, traditional herbal knowledge and awareness relating to science, innovation, life sciences and space research.",
      "Its educational objectives also include employability development, entrepreneurship awareness and livelihood opportunities.",
    ],
    highlights: [
      "Academic & Language Learning",
      "Vocational & Skill Development",
      "Cinema & Media Education",
      "Employability & Entrepreneurship",
    ],
    image: REPRESENTATIVE_IMAGES.educationSkills,
    ctaLabel: "EXPLORE CHARITY SERVICES",
    ctaHref: "/charity-services#education-skill-development",
    icon: BookOpen,
  },
  {
    id: "environment",
    label: "Environment & Farming",
    eyebrow: "Ecology & Rural Growth",
    heading: "Protecting Nature. Supporting Sustainable Growth.",
    paragraphs: [
      "Environmental sustainability and agricultural development form important parts of the foundation's objectives.",
      "The organisation seeks to promote conservation of natural resources, climate awareness, ecological balance, sustainable farming practices, agricultural development, rural advancement and farmer awareness.",
    ],
    highlights: [
      "Forest & Resource Conservation",
      "Sustainable Farming Practices",
      "Water & Ecological Balance",
      "Rural & Farmer Awareness",
    ],
    image: REPRESENTATIVE_IMAGES.environmentAgriculture,
    ctaLabel: "VIEW ENVIRONMENTAL OBJECTIVES",
    ctaHref: "/charity-services#environmental-sustainability",
    icon: Leaf,
  },
  {
    id: "women-health",
    label: "Women & Wellbeing",
    eyebrow: "Empowerment & Public Health",
    heading: "Encouraging Empowerment. Strengthening Communities.",
    paragraphs: [
      "The foundation's social welfare objectives include women's welfare, entrepreneurship awareness programmes, self-employment awareness, innovation and community development.",
      "The organisation also aims to promote public awareness relating to sex education, AIDS awareness, alcohol de-addiction, anti-smoking and anti-drug initiatives, alongside yoga and preventive healthcare.",
    ],
    highlights: [
      "Women's Welfare & Enterprise",
      "Self-Employment Awareness",
      "Preventive Health & Yoga",
      "Public Health & De-addiction Education",
    ],
    image: REPRESENTATIVE_IMAGES.womenWelfare,
    ctaLabel: "EXPLORE WELFARE & HEALTH",
    ctaHref: "/charity-services#women-welfare-entrepreneurship",
    icon: Users,
  },
  {
    id: "cricket",
    label: "Sports & Cricket",
    eyebrow: "Sporting Talent & Infrastructure",
    heading: "Encouraging Sporting Talent and Cricket Development",
    paragraphs: [
      "The foundation's objectives include promoting and developing cricket at different levels through coaching, training programmes, tournaments, matches, leagues and sporting events, as well as talent development and facilities for players, coaches, officials and sports enthusiasts.",
      "Its stated institutional objectives include developing formal relationships and collaboration with recognised cricket organisations, including TNCA, BCCI, ICC and other national and international cricket bodies, subject to applicable laws.",
    ],
    highlights: [
      "Cricket Coaching & Training",
      "Tournaments, Matches & Leagues",
      "Talent Identification",
      "Player & Coach Facilities",
    ],
    image: REPRESENTATIVE_IMAGES.cricketDevelopment,
    ctaLabel: "VIEW SPORTS & CRICKET",
    ctaHref: "/charity-services#sports-yoga-cricket",
    complianceNote:
      "Note: References to TNCA, BCCI, and ICC reflect stated institutional objectives for future lawful collaboration and do not imply existing affiliation, endorsement, or recognition.",
    icon: Trophy,
  },
  {
    id: "culture",
    label: "Culture & Heritage",
    eyebrow: "Heritage & Traditional Systems",
    heading: "Preserving Knowledge. Respecting Heritage. Supporting Traditions.",
    paragraphs: [
      "The foundation's objectives include encouraging knowledge relating to astrology, spirituality, cultural sciences and traditional knowledge systems.",
      "It also seeks to support temple construction, spiritual tours and the preservation of cultural and spiritual heritage, subject to applicable laws.",
    ],
    highlights: [
      "Indian Cultural Heritage",
      "Traditional Knowledge Systems",
      "Cultural Sciences & Spirituality",
      "Temple & Heritage Preservation",
    ],
    image: REPRESENTATIVE_IMAGES.culturalHeritage,
    ctaLabel: "EXPLORE HERITAGE OBJECTIVES",
    ctaHref: "/charity-services#cultural-spiritual-heritage",
    icon: Landmark,
  },
  {
    id: "science",
    label: "Science & Innovation",
    eyebrow: "Curiosity & Space Awareness",
    heading: "Encouraging Curiosity, Innovation and Scientific Awareness",
    paragraphs: [
      "The foundation seeks to promote science, innovation, life sciences and space research awareness through educational initiatives, seminars, exposure programmes and knowledge-sharing activities.",
    ],
    highlights: [
      "Science & Innovation Seminars",
      "Life Sciences Education",
      "Space Research Awareness",
      "Student Exposure Programmes",
    ],
    image: REPRESENTATIVE_IMAGES.scienceInnovation,
    ctaLabel: "VIEW SCIENCE AWARENESS",
    ctaHref: "/charity-services#science-innovation-research",
    icon: Microscope,
  },
  {
    id: "humanitarian",
    label: "Humanitarian Support",
    eyebrow: "Disaster & Community Relief",
    heading: "Standing Together for Communities in Need",
    paragraphs: [
      "The foundation's objectives include social welfare, community development and humanitarian relief activities, including assistance during natural disasters and emergencies.",
    ],
    highlights: [
      "Community Support Initiatives",
      "Emergency Relief Awareness",
      "Natural Disaster Preparedness",
      "Compassionate Participation",
    ],
    image: REPRESENTATIVE_IMAGES.humanitarianSupport,
    ctaLabel: "SUPPORT OUR MISSION",
    ctaHref: "/funds-and-donations",
    icon: HeartHandshake,
  },
];

export function DevelopmentDomainExplorer() {
  const [selectedId, setSelectedId] = useState<string>(FOCUS_DOMAINS[0].id);
  const shouldReduceMotion = useReducedMotion();
  const activeDomain = FOCUS_DOMAINS.find((d) => d.id === selectedId) || FOCUS_DOMAINS[0];

  return (
    <div className="space-y-8">
      {/* Domain Tabs */}
      <div
        role="tablist"
        aria-label="Development Focus Areas"
        className="flex flex-wrap justify-center gap-2.5"
      >
        {FOCUS_DOMAINS.map((domain) => {
          const Icon = domain.icon;
          const active = domain.id === selectedId;
          return (
            <button
              key={domain.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedId(domain.id)}
              className={`inline-flex items-center gap-2 min-h-[46px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                active
                  ? "bg-[#123C32] text-white shadow-md ring-2 ring-[#C6A052]/40"
                  : "bg-white text-[#123C32] border border-[#123C32]/15 hover:bg-[#EAF0E9]"
              }`}
            >
              <Icon className={`w-4 h-4 ${active ? "text-[#E9D8AE]" : "text-[#087D58]"}`} />
              <span>{domain.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Domain Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeDomain.id}
          role="tabpanel"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl bg-white border border-[#123C32]/12 shadow-[0_16px_48px_rgba(18,60,50,0.06)] p-6 sm:p-10 lg:p-12"
        >
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF0E9] border border-[#087D58]/20 text-[11px] font-bold uppercase tracking-[0.18em] text-[#087D58]">
                <Sparkles className="w-3.5 h-3.5 text-[#C6A052]" aria-hidden="true" />
                <span>{activeDomain.eyebrow}</span>
              </div>

              <h3 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#123C32] leading-tight">
                {activeDomain.heading}
              </h3>

              <div className="space-y-3 text-sm sm:text-base text-[#252B29]/85 leading-relaxed">
                {activeDomain.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 gap-2.5 pt-1">
                {activeDomain.highlights.map((hl) => (
                  <div
                    key={hl}
                    className="px-3.5 py-2.5 rounded-xl bg-[#F8F7F2] border border-[#123C32]/10 text-xs sm:text-sm font-semibold text-[#123C32]"
                  >
                    {hl}
                  </div>
                ))}
              </div>

              {activeDomain.complianceNote && (
                <div className="p-3.5 rounded-xl bg-[#FAF6EC] border border-[#C6A052]/40 flex items-start gap-2.5 text-xs text-[#252B29]/85">
                  <ShieldAlert className="w-4 h-4 text-[#93712A] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{activeDomain.complianceNote}</span>
                </div>
              )}

              <div className="pt-2">
                <Link
                  href={activeDomain.ctaHref}
                  className="inline-flex items-center gap-2.5 min-h-[48px] px-6 py-3 rounded-lg bg-[#123C32] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#087D58] transition-colors shadow-sm"
                >
                  <span>{activeDomain.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 text-[#E9D8AE]" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="rounded-2xl overflow-hidden border border-[#123C32]/10 shadow-md bg-[#F8F7F2]">
                <Image
                  src={activeDomain.image.src}
                  alt={activeDomain.image.alt}
                  width={1200}
                  height={900}
                  className="w-full h-[260px] sm:h-[360px] object-cover"
                />
                <figcaption className="px-4 py-2.5 text-xs text-[#252B29]/70 bg-white border-t border-[#123C32]/10">
                  {activeDomain.image.caption}
                </figcaption>
              </figure>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
