"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ABOUT_PILLARS,
  CHARITY_CATEGORIES,
  CHARTER_CLAUSES,
  REPRESENTATIVE_IMAGES,
} from "@/data/foundation";
import { GuideBanner } from "./PageHelpers";

const PILLAR_VISUAL_MAP: Record<
  string,
  {
    img: (typeof REPRESENTATIVE_IMAGES)[keyof typeof REPRESENTATIVE_IMAGES];
    purpose: string;
    anchor: string;
  }
> = {
  "01": {
    img: REPRESENTATIVE_IMAGES.educationSkills,
    purpose: "Education and Skill Development",
    anchor: "/charity-services#education-skill-development",
  },
  "02": {
    img: REPRESENTATIVE_IMAGES.humanitarianSupport,
    purpose: "Social Welfare and Humanitarian Relief",
    anchor: "/charity-services#social-welfare-humanitarian",
  },
  "03": {
    img: REPRESENTATIVE_IMAGES.environmentAgriculture,
    purpose: "Environmental Sustainability",
    anchor: "/charity-services#environmental-sustainability",
  },
  "04": {
    img: REPRESENTATIVE_IMAGES.womenWelfare,
    purpose: "Women Welfare",
    anchor: "/charity-services#women-welfare-entrepreneurship",
  },
  "05": {
    img: REPRESENTATIVE_IMAGES.healthcareWellbeing,
    purpose: "Healthcare Awareness",
    anchor: "/charity-services#healthcare-public-wellbeing",
  },
  "06": {
    img: REPRESENTATIVE_IMAGES.culturalHeritage,
    purpose: "Cultural and Spiritual Heritage",
    anchor: "/charity-services#cultural-spiritual-heritage",
  },
  "07": {
    img: REPRESENTATIVE_IMAGES.cricketDevelopment,
    purpose: "Sports and Cricket Development",
    anchor: "/charity-services#sports-yoga-cricket",
  },
};

export function SynergyWheel() {
  const [currentPillar, setCurrentPillar] = useState("01");
  const cx = 190;
  const cy = 190;
  const r = 128;

  const nodes = useMemo(
    () =>
      ABOUT_PILLARS.map((pillar, idx) => {
        const angle = (idx * 2 * Math.PI) / ABOUT_PILLARS.length - Math.PI / 2;
        return {
          ...pillar,
          x: cx + r * Math.cos(angle),
          y: cy + r * Math.sin(angle),
        };
      }),
    []
  );

  const pillarOrder: string[] = ABOUT_PILLARS.map((p) => p.number);
  const stepPillar = (dir: "prev" | "next") => {
    const idx = pillarOrder.indexOf(currentPillar);
    const nextIdx = dir === "prev" ? (idx + 6) % 7 : (idx + 1) % 7;
    setCurrentPillar(pillarOrder[nextIdx]);
  };

  const activePillar =
    ABOUT_PILLARS.find((p) => p.number === currentPillar) || ABOUT_PILLARS[0];
  const activeVisual = PILLAR_VISUAL_MAP[activePillar.number];

  return (
    <div className="rounded-3xl bg-gradient-to-br from-white via-[#F8F7F2] to-[#EAF0E9]/70 border border-[#123C32]/12 p-5 sm:p-8 lg:p-10 shadow-sm space-y-6">
      <GuideBanner
        badge="How to Explore Core Objectives"
        steps={[
          "Click any objective row or wheel node (01–07)",
          "Desktop updates the sticky panel right beside your view; mobile expands directly below the item you tapped",
          "Use Explore Services or Support Objective to take action",
        ]}
      />
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-5">
          <div className="flex flex-col items-center rounded-2xl bg-white/95 border border-[#123C32]/12 p-4 shadow-2xs">
            <svg
              viewBox="0 0 380 380"
              className="w-full max-w-[230px] sm:max-w-[260px] h-auto select-none"
              role="img"
              aria-label="Interactive diagram of Scavex Uplift India Foundation seven pillars"
            >
              <circle
                cx={cx}
                cy={cy}
                r={r + 22}
                fill="none"
                stroke="#C6A052"
                strokeOpacity="0.3"
                strokeDasharray="4 6"
                strokeWidth="1.2"
              />
              <circle
                cx={cx}
                cy={cy}
                r={r}
                fill="none"
                stroke="#087D58"
                strokeOpacity="0.24"
                strokeWidth="1.5"
              />
              <circle cx={cx} cy={cy} r="60" fill="#FFFFFF" stroke="#C6A052" strokeWidth="2" />
              {nodes.map((n) => {
                const active = n.number === currentPillar;
                return (
                  <line
                    key={n.number}
                    x1={cx}
                    y1={cy}
                    x2={n.x.toFixed(1)}
                    y2={n.y.toFixed(1)}
                    stroke={active ? "#087D58" : "#123C32"}
                    strokeOpacity={active ? "0.9" : "0.16"}
                    strokeWidth={active ? "2.5" : "1.2"}
                  />
                );
              })}
              <text
                x={cx}
                y={cy - 7}
                textAnchor="middle"
                fill="#123C32"
                fontSize="12"
                fontWeight="800"
                letterSpacing="1.4"
              >
                SCAVEX
              </text>
              <text
                x={cx}
                y={cy + 9}
                textAnchor="middle"
                fill="#087D58"
                fontSize="9"
                fontWeight="700"
                letterSpacing="1.1"
              >
                7 PILLARS
              </text>
              <text
                x={cx}
                y={cy + 22}
                textAnchor="middle"
                fill="#8B6821"
                fontSize="8"
                fontWeight="600"
              >
                SELECT NODE
              </text>
              {nodes.map((n) => {
                const active = n.number === currentPillar;
                return (
                  <g
                    key={n.number}
                    tabIndex={0}
                    role="button"
                    aria-label={`Select Objective ${n.number}: ${n.title}`}
                    onClick={() => setCurrentPillar(n.number)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setCurrentPillar(n.number);
                      }
                    }}
                    className="cursor-pointer outline-none"
                  >
                    <circle
                      cx={n.x.toFixed(1)}
                      cy={n.y.toFixed(1)}
                      r={active ? "28" : "23"}
                      fill={active ? "#123C32" : "#FFFFFF"}
                      stroke={active ? "#C6A052" : "#087D58"}
                      strokeWidth={active ? "2.8" : "1.6"}
                    />
                    <text
                      x={n.x.toFixed(1)}
                      y={(n.y + 4).toFixed(1)}
                      textAnchor="middle"
                      fill={active ? "#E9D8AE" : "#123C32"}
                      fontSize="11.5"
                      fontWeight="800"
                      fontFamily="monospace"
                    >
                      {n.number}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="space-y-3.5 sm:space-y-3">
            {ABOUT_PILLARS.map((p) => {
              const active = p.number === currentPillar;
              const vm = PILLAR_VISUAL_MAP[p.number];
              return (
                <div
                  key={p.number}
                  className="rounded-2xl overflow-hidden border border-[#123C32]/14 bg-white shadow-2xs"
                >
                  <button
                    type="button"
                    aria-expanded={active}
                    onClick={() => setCurrentPillar(p.number)}
                    className={`w-full text-left px-4 py-4 flex items-start justify-between gap-3 transition-colors ${
                      active
                        ? "bg-[#123C32] text-white border-[#C6A052] shadow-sm"
                        : "bg-white text-[#123C32] hover:bg-[#EAF0E9]/60"
                    }`}
                  >
                    <span className="flex items-start gap-3 min-w-0 flex-1">
                      <span className="w-8 h-8 rounded-lg bg-[#EAF0E9] text-[#087D58] font-mono text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5">
                        {p.number}
                      </span>
                      <span className="font-display font-bold text-sm sm:text-[15px] leading-snug break-words">
                        {p.title}
                      </span>
                    </span>
                    <span className="flex items-center gap-1.5 shrink-0 pt-0.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FAF6EC] text-[#8B6821] border border-[#C6A052]/40">
                        {active ? "Viewing" : "Inspect"}
                      </span>
                      <span className="text-xs font-bold" aria-hidden="true">
                        {active ? "▾" : "▸"}
                      </span>
                    </span>
                  </button>

                  {active && (
                    <div className="lg:hidden p-4 sm:p-5 bg-[#F8F7F2] border-t border-[#123C32]/12 space-y-4">
                      <div className="relative h-44 rounded-xl overflow-hidden border border-[#123C32]/10">
                        <img
                          src={vm.img.src}
                          alt={vm.img.alt}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute bottom-2.5 left-2.5 px-3 py-1 rounded-full bg-white/95 text-[11px] font-bold text-[#123C32]">
                          Objective {p.number} of 07
                        </span>
                      </div>
                      <p className="text-sm text-[#252B29]/90 leading-relaxed">{p.summary}</p>
                      <ul className="space-y-2">
                        {p.objectives.map((o, oIdx) => (
                          <li
                            key={oIdx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[#252B29]/85 p-2.5 rounded-xl bg-white border border-[#123C32]/8"
                          >
                            <span className="text-[#087D58] font-bold shrink-0" aria-hidden="true">
                              &#10003;
                            </span>
                            <span className="leading-relaxed">{o}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                        <Link
                          href={vm.anchor}
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#123C32] text-white text-xs font-bold text-center"
                        >
                          Explore in Charity Services &rarr;
                        </Link>
                        <Link
                          href={`/funds-and-donations?purpose=${encodeURIComponent(vm.purpose)}#donation-form`}
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-xl bg-white border border-[#C6A052] text-[#123C32] text-xs font-bold text-center"
                        >
                          Support This Objective
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="hidden lg:block lg:col-span-7 lg:sticky lg:top-28">
          <div className="rounded-3xl bg-white border border-[#123C32]/15 shadow-[0_18px_46px_rgba(18,60,50,0.08)] overflow-hidden">
            <div
              aria-hidden="true"
              className="h-1.5 w-full bg-gradient-to-r from-[#087D58] via-[#C6A052] to-[#123C32]"
            />
            <div className="relative h-60 overflow-hidden bg-[#EAF0E9]">
              <img
                src={activeVisual.img.src}
                alt={activeVisual.img.alt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#123C32]/75 via-[#123C32]/20 to-transparent"
              />
              <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between gap-4">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-white/95 text-[#087D58] text-xs font-bold uppercase tracking-wider mb-1.5">
                    Objective {activePillar.number} of 07
                  </span>
                  <h3 className="font-display font-bold text-2xl text-white leading-tight">
                    {activePillar.title}
                  </h3>
                </div>
              </div>
            </div>
            <div className="p-7 space-y-5">
              <p className="font-editorial italic text-xl text-[#123C32] border-l-2 border-[#C6A052] pl-4 leading-snug">
                {activePillar.summary}
              </p>
              <div className="space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#087D58]">
                  Stated Institutional Objectives
                </p>
                <ul className="space-y-2">
                  {activePillar.objectives.map((o, oIdx) => (
                    <li
                      key={oIdx}
                      className="flex items-start gap-2.5 text-sm text-[#252B29]/90 p-2.5 rounded-xl bg-[#F8F7F2] border border-[#123C32]/8"
                    >
                      <span className="text-[#087D58] font-bold" aria-hidden="true">
                        &#10003;
                      </span>
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-3 border-t border-[#123C32]/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2.5">
                  <Link
                    href={activeVisual.anchor}
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-xl bg-[#123C32] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#087D58]"
                  >
                    Explore in Charity Services &rarr;
                  </Link>
                  <Link
                    href={`/funds-and-donations?purpose=${encodeURIComponent(activeVisual.purpose)}#donation-form`}
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-xl bg-white border border-[#C6A052] text-[#123C32] text-xs font-bold uppercase tracking-wider hover:bg-[#FAF6EC]"
                  >
                    Support Objective
                  </Link>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepPillar("prev")}
                    aria-label="Previous Objective"
                    className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#F8F7F2] border border-[#123C32]/15 text-xs font-bold text-[#123C32] hover:bg-[#EAF0E9]"
                  >
                    &larr; Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => stepPillar("next")}
                    aria-label="Next Objective"
                    className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#F8F7F2] border border-[#123C32]/15 text-xs font-bold text-[#123C32] hover:bg-[#EAF0E9]"
                  >
                    Next &rarr;
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CharterMatrix() {
  const [activeClause, setActiveClause] = useState("01");
  const [showAll, setShowAll] = useState(false);
  const clauseOrder = ["01", "02", "03", "04"];

  const stepClause = (dir: "prev" | "next") => {
    const idx = clauseOrder.indexOf(activeClause);
    const nextIdx = dir === "prev" ? (idx + 3) % 4 : (idx + 1) % 4;
    setShowAll(false);
    setActiveClause(clauseOrder[nextIdx]);
  };

  const visibleClauses = showAll
    ? CHARTER_CLAUSES
    : CHARTER_CLAUSES.filter((c) => c.clauseNumber === activeClause);

  return (
    <div className="space-y-6">
      <GuideBanner
        badge="How to Inspect Charter Objects"
        steps={[
          "Choose Clause 01–04 below (or click View All 4 Clauses)",
          "Review the activity domains shown directly inside the card",
          "Use Next / Previous Clause at the bottom to step sequentially",
        ]}
      />
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Official Foundation Charter Clauses"
          className="flex flex-wrap gap-2.5"
        >
          {CHARTER_CLAUSES.map((c) => {
            const active = !showAll && c.clauseNumber === activeClause;
            return (
              <button
                key={c.clauseNumber}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setShowAll(false);
                  setActiveClause(c.clauseNumber);
                }}
                className={`inline-flex items-center gap-2.5 min-h-[46px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all border ${
                  active
                    ? "bg-[#123C32] text-white border-[#C6A052] shadow-md"
                    : "bg-white text-[#123C32] border-[#123C32]/15 hover:bg-[#EAF0E9]"
                }`}
              >
                <span className="px-2 py-0.5 rounded font-mono text-[11px] font-bold bg-[#EAF0E9] text-[#087D58]">
                  {c.clauseNumber}
                </span>
                <span>{c.shortLabel}</span>
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-bold text-[#087D58] px-3 py-1.5 rounded-lg bg-[#EAF0E9]">
            {showAll
              ? "Showing All 4 Charter Clauses"
              : `Active: Charter Clause ${activeClause} of 04`}
          </span>
          <button
            type="button"
            aria-pressed={showAll}
            onClick={() => setShowAll((v) => !v)}
            className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border ${
              showAll
                ? "bg-[#EAF0E9] text-[#123C32] border-[#087D58]"
                : "bg-white text-[#123C32] border-[#123C32]/20 hover:bg-[#F8F7F2]"
            }`}
          >
            <span>{showAll ? "Show Single Clause View" : "View All 4 Clauses"}</span>
          </button>
        </div>
      </div>

      <div className="space-y-8">
        {visibleClauses.map((clause) => (
          <div
            key={clause.clauseNumber}
            className="rounded-3xl bg-white border border-[#123C32]/12 shadow-[0_16px_44px_rgba(18,60,50,0.06)] overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="h-1 w-full bg-gradient-to-r from-[#087D58] via-[#C6A052] to-[#123C32]"
            />
            <div className="px-6 py-5 sm:px-9 bg-[#F8F7F2] border-b border-[#123C32]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="inline-block font-mono text-xs font-bold uppercase tracking-widest text-[#087D58]">
                  Charter Object Clause {clause.clauseNumber} of 04
                </span>
                <h3 className="font-display font-bold text-2xl text-[#123C32]">
                  {clause.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#252B29]/75">{clause.subtitle}</p>
              </div>
              <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#C6A052]/40 text-xs font-bold text-[#8B6821] shrink-0 self-start sm:self-center">
                {clause.modules.length} Activity Domains
              </span>
            </div>
            <div className="p-6 sm:p-8 grid md:grid-cols-2 gap-5">
              {clause.modules.map((mod) => (
                <article
                  key={mod.code}
                  className="rounded-2xl bg-[#F8F7F2]/80 border border-[#123C32]/10 p-5 flex flex-col justify-between gap-4 hover:bg-white hover:border-[#087D58]/30 hover:shadow-md transition-all"
                >
                  <div className="space-y-3.5">
                    <div className="flex flex-col sm:flex-row sm:items-start gap-3.5 sm:gap-4">
                      <div className="relative w-16 h-16 sm:w-18 sm:h-18 rounded-xl overflow-hidden border border-[#123C32]/10 shrink-0 bg-[#EAF0E9]">
                        <img
                          src={mod.image.src}
                          alt={mod.image.alt}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="space-y-1 min-w-0">
                        <span className="inline-block font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#EAF0E9] text-[#087D58]">
                          OBJECT {mod.code}
                        </span>
                        <h4 className="font-display font-bold text-base sm:text-lg text-[#123C32] leading-snug">
                          {mod.title}
                        </h4>
                        <p className="text-xs text-[#252B29]/80 leading-relaxed">{mod.summary}</p>
                      </div>
                    </div>
                    <ul className="grid sm:grid-cols-2 gap-2">
                      {mod.activities.map((a, aIdx) => (
                        <li
                          key={aIdx}
                          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-[#123C32]/10 text-xs font-semibold text-[#123C32]"
                        >
                          <span className="text-[#087D58]" aria-hidden="true">
                            &#10003;
                          </span>
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                    {mod.legalNote && (
                      <div className="px-3 py-2 rounded-lg bg-[#FAF6EC] border border-[#C6A052]/40 text-[11px] text-[#252B29]/80">
                        {mod.legalNote}
                      </div>
                    )}
                  </div>
                  <div className="pt-3 border-t border-[#123C32]/10 flex items-center justify-between">
                    <Link
                      href={mod.serviceHref}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#087D58] hover:text-[#123C32]"
                    >
                      Explore Service Category &rarr;
                    </Link>
                    <Link
                      href="/join-with-us"
                      className="text-[11px] font-semibold text-[#252B29]/70 hover:text-[#123C32] underline"
                    >
                      Volunteer
                    </Link>
                  </div>
                </article>
              ))}
            </div>
            <div className="px-6 py-4 sm:px-9 bg-[#F8F7F2]/75 border-t border-[#123C32]/10 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => stepClause("prev")}
                className="min-h-[40px] px-4 py-1.5 rounded-lg bg-white border border-[#123C32]/15 text-xs font-bold text-[#123C32] hover:bg-[#EAF0E9]"
              >
                &larr; Previous Clause
              </button>
              <span className="text-xs font-semibold text-[#252B29]/70">
                Clause {clause.clauseNumber} of 04
              </span>
              <button
                type="button"
                onClick={() => stepClause("next")}
                className="min-h-[40px] px-4 py-1.5 rounded-lg bg-[#123C32] text-white text-xs font-bold hover:bg-[#087D58]"
              >
                Next Clause &rarr;
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MandateScopeChart() {
  const [mode, setMode] = useState<"bar" | "donut" | "table">("bar");
  const [currentCat, setCurrentCat] = useState(CHARITY_CATEGORIES[0].id);

  const palette = [
    "#123C32",
    "#087D58",
    "#C6A052",
    "#1E5B4C",
    "#2F9E77",
    "#A98234",
    "#0F4D3F",
    "#47B089",
    "#8B6821",
    "#252B29",
    "#087D58",
  ];
  const totalSubs = CHARITY_CATEGORIES.reduce((s, c) => s + c.subcategories.length, 0);
  const maxCount = Math.max(...CHARITY_CATEGORIES.map((c) => c.subcategories.length));
  const radius = 82;
  const circ = 2 * Math.PI * radius;

  const ringSegments = useMemo(
    () =>
      CHARITY_CATEGORIES.map((cat, idx) => {
        const seg = (cat.subcategories.length / totalSubs) * circ;
        const offset = -CHARITY_CATEGORIES.slice(0, idx).reduce(
          (acc, prev) => acc + (prev.subcategories.length / totalSubs) * circ,
          0
        );
        return {
          cat,
          color: palette[idx % palette.length],
          seg,
          offset,
        };
      }),
    [circ, totalSubs]
  );

  const activeCat =
    CHARITY_CATEGORIES.find((c) => c.id === currentCat) || CHARITY_CATEGORIES[0];

  const stepCat = (dir: "prev" | "next") => {
    const idx = CHARITY_CATEGORIES.findIndex((c) => c.id === currentCat);
    const len = CHARITY_CATEGORIES.length;
    const nextIdx = dir === "prev" ? (idx - 1 + len) % len : (idx + 1) % len;
    setCurrentCat(CHARITY_CATEGORIES[nextIdx].id);
  };

  return (
    <div className="rounded-3xl bg-white border border-[#123C32]/12 shadow-[0_18px_50px_rgba(18,60,50,0.06)] p-6 sm:p-10 space-y-6">
      <GuideBanner
        badge="Interactive Chart Guide"
        steps={[
          "Switch between Bars, Ring, or Table views",
          "Click or hover any category on the left to load its preview card right beside it",
          "On mobile, tapping a row opens the preview card directly below",
        ]}
      />
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#123C32]/10">
            <div>
              <h3 className="font-display font-bold text-lg text-[#123C32]">
                Charitable Mandate Scope ({totalSubs} Stated Focus Areas)
              </h3>
              <p className="text-xs text-[#252B29]/70">
                Factual distribution of initiatives defined across our {CHARITY_CATEGORIES.length}{" "}
                directory categories
              </p>
            </div>
            <div
              role="group"
              aria-label="Chart view format"
              className="inline-flex rounded-xl bg-[#F8F7F2] p-1 border border-[#123C32]/10"
            >
              {(["bar", "donut", "table"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={mode === m}
                  onClick={() => setMode(m)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                    mode === m ? "bg-[#123C32] text-white" : "text-[#123C32]"
                  }`}
                >
                  {m === "bar" ? "Bars" : m === "donut" ? "Ring" : "Table"}
                </button>
              ))}
            </div>
          </div>

          {mode === "bar" && (
            <figure className="space-y-2.5">
              {CHARITY_CATEGORIES.map((cat) => {
                const pct = Math.round((cat.subcategories.length / maxCount) * 100);
                const selected = cat.id === currentCat;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCurrentCat(cat.id)}
                    onMouseEnter={() => setCurrentCat(cat.id)}
                    className={`w-full text-left p-2.5 rounded-xl border transition-colors ${
                      selected
                        ? "border-[#C6A052] bg-[#EAF0E9] shadow-xs"
                        : "border-transparent hover:bg-[#F8F7F2]"
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between text-xs font-semibold mb-1.5 gap-x-2 gap-y-0.5">
                      <span className="text-[#123C32] leading-snug">
                        <span className="font-mono text-[#087D58] mr-1.5">{cat.number}.</span>
                        {cat.title}
                      </span>
                      <span className="font-mono font-bold text-[#087D58] shrink-0">
                        {cat.subcategories.length} initiatives
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-[#EAF0E9] overflow-hidden">
                      <div
                        style={{ width: `${pct}%` }}
                        className="h-full rounded-full bg-gradient-to-r from-[#123C32] via-[#087D58] to-[#C6A052]"
                      />
                    </div>
                  </button>
                );
              })}
            </figure>
          )}

          {mode === "donut" && (
            <div className="grid sm:grid-cols-12 gap-6 items-center py-2">
              <div className="sm:col-span-6 flex justify-center">
                <svg
                  viewBox="0 0 240 240"
                  className="w-56 h-56"
                  role="img"
                  aria-label={`Ring chart across ${CHARITY_CATEGORIES.length} charity categories`}
                >
                  <g transform="rotate(-90 120 120)">
                    {ringSegments.map(({ cat, color, seg, offset }) => (
                      <circle
                        key={cat.id}
                        cx="120"
                        cy="120"
                        r={radius}
                        fill="transparent"
                        stroke={color}
                        strokeWidth="26"
                        strokeDasharray={`${Math.max(seg - 2, 1).toFixed(1)} ${circ.toFixed(1)}`}
                        strokeDashoffset={offset.toFixed(1)}
                        onClick={() => setCurrentCat(cat.id)}
                        className="cursor-pointer"
                      />
                    ))}
                  </g>
                  <text
                    x="120"
                    y="112"
                    textAnchor="middle"
                    fill="#123C32"
                    fontSize="26"
                    fontWeight="800"
                  >
                    {activeCat.subcategories.length}
                  </text>
                  <text
                    x="120"
                    y="132"
                    textAnchor="middle"
                    fill="#087D58"
                    fontSize="10"
                    fontWeight="700"
                  >
                    CATEGORY {activeCat.number}
                  </text>
                  <text x="120" y="148" textAnchor="middle" fill="#252B29" fontSize="9">
                    of {totalSubs} areas
                  </text>
                </svg>
              </div>
              <div className="sm:col-span-6 space-y-1.5">
                {CHARITY_CATEGORIES.map((cat, idx) => {
                  const pct = ((cat.subcategories.length / totalSubs) * 100).toFixed(1);
                  const selected = cat.id === currentCat;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCurrentCat(cat.id)}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg border text-xs text-left ${
                        selected
                          ? "border-[#C6A052] bg-[#EAF0E9]"
                          : "border-transparent hover:bg-[#F8F7F2]"
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ background: palette[idx % palette.length] }}
                        />
                        <span className="leading-snug">{cat.title}</span>
                      </span>
                      <span className="font-mono shrink-0">{pct}%</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {mode === "table" && (
            <div className="overflow-x-auto rounded-xl border border-[#123C32]/12">
              <table className="w-full text-xs sm:text-sm text-left">
                <thead className="bg-[#F8F7F2] text-[#123C32] text-xs uppercase">
                  <tr>
                    <th scope="col" className="p-3">
                      Code
                    </th>
                    <th scope="col" className="p-3">
                      Category
                    </th>
                    <th scope="col" className="p-3 text-right">
                      Focus Areas
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {CHARITY_CATEGORIES.map((cat) => (
                    <tr
                      key={cat.id}
                      onClick={() => setCurrentCat(cat.id)}
                      className={`border-t border-[#123C32]/10 cursor-pointer ${
                        cat.id === currentCat ? "bg-[#EAF0E9]" : "hover:bg-[#F8F7F2]"
                      }`}
                    >
                      <td className="p-3 font-mono text-[#087D58]">{cat.number}</td>
                      <td className="p-3 text-[#123C32]">{cat.title}</td>
                      <td className="p-3 text-right font-mono font-bold text-[#123C32]">
                        {cat.subcategories.length}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <div className="rounded-2xl bg-[#F8F7F2] border border-[#C6A052]/40 overflow-hidden shadow-sm">
            <div className="relative h-48">
              <img
                src={activeCat.image.src}
                alt={activeCat.image.alt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-3 left-4 px-3 py-1 rounded-full bg-white/95 text-[11px] font-bold text-[#123C32]">
                Category {activeCat.number} &bull; {activeCat.subcategories.length} Subcategories
              </span>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <h4 className="font-display font-bold text-xl text-[#123C32]">{activeCat.title}</h4>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => stepCat("prev")}
                    aria-label="Previous Category"
                    className="w-8 h-8 rounded-lg bg-white border border-[#123C32]/15 text-xs font-bold text-[#123C32] hover:bg-[#EAF0E9]"
                  >
                    &larr;
                  </button>
                  <button
                    type="button"
                    onClick={() => stepCat("next")}
                    aria-label="Next Category"
                    className="w-8 h-8 rounded-lg bg-white border border-[#123C32]/15 text-xs font-bold text-[#123C32] hover:bg-[#EAF0E9]"
                  >
                    &rarr;
                  </button>
                </div>
              </div>
              <p className="text-sm text-[#252B29]/85 leading-relaxed">{activeCat.description}</p>
              <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto pr-1">
                {activeCat.subcategories.map((s, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-2.5 py-1 rounded-md bg-white border border-[#123C32]/12 text-[11px] font-medium text-[#123C32]"
                  >
                    <strong className="font-mono text-[#087D58] mr-1">
                      {String(sIdx + 1).padStart(2, "0")}.
                    </strong>
                    {s}
                  </span>
                ))}
              </div>
              <div className="pt-2 flex flex-wrap gap-4 border-t border-[#123C32]/10">
                <Link
                  href={`/charity-services#${activeCat.id}`}
                  className="text-xs font-bold uppercase tracking-wider text-[#087D58] hover:text-[#123C32]"
                >
                  Explore Category &rarr;
                </Link>
                <Link
                  href={`/funds-and-donations?purpose=${encodeURIComponent(activeCat.donationCategory)}`}
                  className="text-xs font-bold uppercase tracking-wider text-[#8B6821] hover:text-[#123C32]"
                >
                  Fund This Area &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function All87ObjectivesExplorer() {
  const [activeCat, setActiveCat] = useState("all");
  const [query, setQuery] = useState("");

  const enrichedCategories = useMemo(() => {
    const accents = ["border-l-[#087D58]", "border-l-[#C6A052]", "border-l-[#123C32]"];
    const badges = [
      "bg-[#EAF0E9] text-[#087D58] border-[#087D58]/25",
      "bg-[#FAF6EC] text-[#8B6821] border-[#C6A052]/40",
      "bg-[#123C32] text-[#E9D8AE] border-[#123C32]",
    ];
    return CHARITY_CATEGORIES.map((cat, cIdx) => {
      const baseOffset = CHARITY_CATEGORIES.slice(0, cIdx).reduce(
        (acc, prev) => acc + prev.subcategories.length,
        0
      );
      const startNum = baseOffset + 1;
      const endNum = baseOffset + cat.subcategories.length;
      const indexedItems = cat.subcategories.map((sub, sIdx) => ({
        globalNumber: String(baseOffset + sIdx + 1).padStart(2, "0"),
        localNumber: String(sIdx + 1).padStart(2, "0"),
        title: sub,
      }));
      return {
        ...cat,
        startLabel: String(startNum).padStart(2, "0"),
        endLabel: String(endNum).padStart(2, "0"),
        accentClass: accents[cIdx % accents.length],
        badgeClass: badges[cIdx % badges.length],
        indexedItems,
      };
    });
  }, []);

  const totalSubs = CHARITY_CATEGORIES.reduce((s, c) => s + c.subcategories.length, 0);
  const q = query.trim().toLowerCase();

  const filteredGroups = useMemo(
    () =>
      enrichedCategories
        .filter((g) => activeCat === "all" || activeCat === g.id)
        .map((g) => ({
          ...g,
          visibleItems: g.indexedItems.filter((item) =>
            !q || item.title.toLowerCase().includes(q)
          ),
        }))
        .filter((g) => g.visibleItems.length > 0),
    [activeCat, enrichedCategories, q]
  );

  const visibleCount = filteredGroups.reduce((s, g) => s + g.visibleItems.length, 0);

  return (
    <div className="space-y-8">
      <GuideBanner
        badge={`Complete Directory of All ${totalSubs} Objectives`}
        steps={[
          "Filter by Category chip or type a keyword (e.g., Cricket, Yoga, Space, Farming)",
          `Inspect every numbered objective (#01–#${totalSubs}) highlighted below`,
          "Click Fund Area or Apply on any category to participate",
        ]}
      />
      <div className="rounded-3xl bg-white border border-[#123C32]/15 p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <label htmlFor="home-87-search" className="visually-hidden">
              Filter all {totalSubs} objectives
            </label>
            <input
              id="home-87-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Filter all ${totalSubs} objectives (e.g., yoga, space, farming, cricket, civic, disaster)...`}
              className="field-control text-sm"
            />
          </div>
          <span className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#EAF0E9] border border-[#087D58]/25 text-xs font-bold text-[#123C32] shrink-0">
            Showing {visibleCount} of {totalSubs} Highlighted Objectives
          </span>
        </div>
        <div role="region" aria-label="Filter objectives by category" className="flex flex-wrap gap-2.5">
          <button
            type="button"
            aria-pressed={activeCat === "all"}
            onClick={() => setActiveCat("all")}
            className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-bold border transition-colors ${
              activeCat === "all"
                ? "bg-[#123C32] text-white border-[#C6A052] shadow-md"
                : "bg-white text-[#123C32] border-[#123C32]/15 hover:bg-[#EAF0E9]"
            }`}
          >
            All {totalSubs} Objectives
          </button>
          {enrichedCategories.map((c) => {
            const active = activeCat === c.id;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCat(c.id)}
                className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                  active
                    ? "bg-[#123C32] text-white border-[#C6A052] shadow-md"
                    : "bg-white text-[#123C32] border-[#123C32]/15 hover:bg-[#EAF0E9]"
                }`}
              >
                <span className="font-mono text-[#087D58] mr-1">{c.number}.</span>
                {c.title} <span className="opacity-70">({c.indexedItems.length})</span>
              </button>
            );
          })}
        </div>
      </div>

      {filteredGroups.length === 0 ? (
        <div className="rounded-3xl bg-white border border-[#123C32]/15 p-10 text-center space-y-2">
          <p className="font-display font-bold text-xl text-[#123C32]">
            No Matching Objectives Found
          </p>
          <p className="text-sm text-[#252B29]/75">
            Try clearing your keyword or selecting All {totalSubs} Objectives above.
          </p>
        </div>
      ) : (
        <div className="space-y-8 sm:space-y-10">
          {filteredGroups.map((cat) => (
            <article
              key={cat.id}
              className="rounded-3xl bg-white border border-[#123C32]/14 shadow-[0_14px_40px_rgba(18,60,50,0.06)] overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="h-1.5 w-full bg-gradient-to-r from-[#123C32] via-[#087D58] to-[#C6A052]"
              />
              <div className="p-5 sm:p-7 bg-[#F8F7F2] border-b border-[#123C32]/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start sm:items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden border border-[#123C32]/12 shrink-0 bg-[#EAF0E9]">
                    <img
                      src={cat.image.src}
                      alt={cat.image.alt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold border ${cat.badgeClass}`}
                      >
                        CATEGORY {cat.number}
                      </span>
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-white border border-[#C6A052]/40 text-[11px] font-mono font-bold text-[#8B6821]">
                        Objectives #{cat.startLabel}&ndash;#{cat.endLabel}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-[#123C32]">
                      {cat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#252B29]/75">{cat.description}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5 shrink-0">
                  <Link
                    href={`/charity-services#${cat.id}`}
                    className="inline-flex items-center justify-center min-h-[42px] px-4 py-2 rounded-xl bg-white border border-[#123C32]/20 text-xs font-bold text-[#123C32] hover:bg-[#EAF0E9]"
                  >
                    Open Section &rarr;
                  </Link>
                  <Link
                    href={`/funds-and-donations?purpose=${encodeURIComponent(cat.donationCategory)}#donation-form`}
                    className="inline-flex items-center justify-center min-h-[42px] px-4 py-2 rounded-xl bg-[#123C32] text-white text-xs font-bold hover:bg-[#087D58]"
                  >
                    Fund Area &rarr;
                  </Link>
                </div>
              </div>
              <div className="p-5 sm:p-7 grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {cat.visibleItems.map((item) => (
                  <div
                    key={item.globalNumber}
                    className={`obj-tile-highlight rounded-2xl p-4 bg-[#F8F7F2]/70 hover:bg-white border border-[#123C32]/12 border-l-4 ${cat.accentClass} flex items-start gap-3`}
                  >
                    <span className="inline-flex items-center justify-center min-w-[34px] h-7 px-2 rounded-lg bg-[#EAF0E9] text-[#087D58] font-mono text-xs font-extrabold shrink-0">
                      #{item.globalNumber}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#252B29]/55">
                        Cat {cat.number} &bull; Item {item.localNumber}
                      </p>
                      <p className="font-display font-bold text-sm text-[#123C32] leading-snug mt-0.5">
                        {item.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export function CharityDirectorySearch() {
  const [query, setQuery] = useState("");
  const totalCats = CHARITY_CATEGORIES.length;
  const totalSubs = CHARITY_CATEGORIES.reduce((s, c) => s + c.subcategories.length, 0);
  const q = query.trim().toLowerCase();

  const matches = useMemo(() => {
    if (!q) return [];
    return CHARITY_CATEGORIES.flatMap((cat) => {
      const catHit =
        cat.title.toLowerCase().includes(q) || cat.description.toLowerCase().includes(q);
      const subHits = cat.subcategories.filter((s) => s.toLowerCase().includes(q));
      if (!catHit && subHits.length === 0) return [];
      return [
        {
          id: cat.id,
          number: cat.number,
          title: cat.title,
          subs: subHits.length > 0 ? subHits : cat.subcategories.slice(0, 3),
        },
      ];
    });
  }, [q]);

  return (
    <search className="rounded-2xl bg-white border border-[#123C32]/15 p-5 sm:p-6 shadow-sm space-y-4 block">
      <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="relative flex-1">
          <label htmlFor="charity-directory-search" className="visually-hidden">
            Search charitable services and initiatives
          </label>
          <input
            id="charity-directory-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search initiatives (e.g., cricket, yoga, farming, civic, language, space, women)..."
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            className="field-control pr-10 text-sm"
          />
          {q && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full hover:bg-[#EAF0E9] text-[#123C32]"
            >
              &times;
            </button>
          )}
        </div>
        <span className="text-xs font-semibold text-[#252B29]/70 shrink-0">
          {q
            ? `${matches.length} matching categor${matches.length === 1 ? "y" : "ies"}`
            : `${totalCats} Categories • ${totalSubs} Initiatives`}
        </span>
      </form>
      {q && (
        <div aria-live="polite" className="pt-2 border-t border-[#123C32]/10">
          {matches.length === 0 ? (
            <p className="text-sm text-[#252B29]/75 py-2">
              No initiatives matched your search. Try <em>education</em>, <em>yoga</em>,{" "}
              <em>farming</em>, <em>civic</em>, or <em>cricket</em>.
            </p>
          ) : (
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {matches.map((m) => (
                <li key={m.id}>
                  <a
                    href={`#${m.id}`}
                    className="block p-3.5 rounded-xl bg-[#F8F7F2] hover:bg-[#EAF0E9] border border-[#123C32]/10 transition-colors"
                  >
                    <div className="font-display font-bold text-sm text-[#123C32]">
                      {m.number}. {m.title} &rarr;
                    </div>
                    <p className="text-xs text-[#252B29]/75 mt-1 leading-relaxed">
                      {m.subs.join(" • ")}
                    </p>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </search>
  );
}

export function PillarsAccordion() {
  const [openSet, setOpenSet] = useState<Record<string, boolean>>({ "01": true });

  const expandAll = () => {
    const next: Record<string, boolean> = {};
    ABOUT_PILLARS.forEach((p) => {
      next[p.number] = true;
    });
    setOpenSet(next);
  };

  const collapseOthers = () => {
    setOpenSet({ "01": true });
  };

  return (
    <div className="space-y-6 pt-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display font-bold text-2xl text-[#123C32]">
            Complete Pillar Dossiers (Click Any Pillar Header to Expand)
          </h3>
          <p className="text-xs sm:text-sm text-[#252B29]/75">
            Each dossier lists stated objectives, charter share, and mapped Charity Service
            categories.
          </p>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={expandAll}
            className="min-h-[40px] px-4 py-1.5 rounded-lg bg-[#123C32] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#087D58]"
          >
            Expand All 7 Pillars
          </button>
          <button
            type="button"
            onClick={collapseOthers}
            className="min-h-[40px] px-4 py-1.5 rounded-lg bg-[#F8F7F2] border border-[#123C32]/15 text-[#123C32] text-xs font-bold uppercase tracking-wider hover:bg-[#EAF0E9]"
          >
            Collapse Others
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {ABOUT_PILLARS.map((p) => {
          const isOpen = !!openSet[p.number];
          const vm = PILLAR_VISUAL_MAP[p.number];
          return (
            <details
              key={p.number}
              open={isOpen}
              onToggle={(e) => {
                const open = (e.currentTarget as HTMLDetailsElement).open;
                setOpenSet((prev) => ({ ...prev, [p.number]: open }));
              }}
              className="rounded-3xl bg-white border border-[#123C32]/14 shadow-sm overflow-hidden group"
            >
              <summary className="cursor-pointer list-none px-6 py-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F8F7F2] transition-colors">
                <div className="flex items-center gap-4 min-w-0">
                  <span className="w-11 h-11 rounded-2xl bg-[#EAF0E9] text-[#087D58] font-mono text-sm font-bold inline-flex items-center justify-center shrink-0">
                    {p.number}
                  </span>
                  <div className="min-w-0">
                    <h4 className="font-display font-bold text-lg sm:text-xl text-[#123C32]">
                      {p.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#252B29]/75 line-clamp-1">{p.summary}</p>
                  </div>
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#087D58] shrink-0">
                  {p.objectives.length} Objectives
                </span>
              </summary>
              <div className="px-6 pb-7 sm:px-8 pt-2 border-t border-[#123C32]/10 grid lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-4 rounded-2xl overflow-hidden border border-[#123C32]/10 h-48">
                  <img
                    src={vm.img.src}
                    alt={vm.img.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-8 space-y-4">
                  <p className="text-sm sm:text-base text-[#252B29]/90 leading-relaxed">
                    {p.summary}
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-2.5">
                    {p.objectives.map((o, oIdx) => (
                      <li
                        key={oIdx}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#252B29]/85 p-2.5 rounded-xl bg-[#F8F7F2] border border-[#123C32]/8"
                      >
                        <span className="text-[#087D58] font-bold shrink-0" aria-hidden="true">
                          &#10003;
                        </span>
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <Link
                      href={vm.anchor}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-[#123C32] text-white text-xs font-bold"
                    >
                      Explore Service Directory &rarr;
                    </Link>
                    <Link
                      href={`/funds-and-donations?purpose=${encodeURIComponent(vm.purpose)}#donation-form`}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-[#EAF0E9] text-[#123C32] text-xs font-bold"
                    >
                      Support This Pillar
                    </Link>
                  </div>
                </div>
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}
