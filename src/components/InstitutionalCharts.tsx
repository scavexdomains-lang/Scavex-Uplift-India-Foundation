"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Compass,
  FileCheck2,
  HeartHandshake,
  Lock,
  PieChart,
  ShieldCheck,
  Sparkles,
  Table2,
} from "lucide-react";
import {
  ABOUT_PILLARS,
  CHARITY_CATEGORIES,
  DONATION_CATEGORIES,
  SUGGESTED_DONATION_AMOUNTS,
} from "@/data/foundation";

/**
 * Top viewport reading/scroll progress indicator in Emerald -> Gold gradient.
 */
export function ScrollProgressBar() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-gradient-to-r from-[#087D58] via-[#C6A052] to-[#123C32] pointer-events-none"
    />
  );
}

const CHART_PALETTE = [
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
];

/**
 * Chart 1: Factual Charter Scope Visualization with Bar Chart, Donut Ring Chart,
 * and Accessible Data Table toggle, computed strictly from CHARITY_CATEGORIES.
 */
export function CharterScopeChart() {
  const shouldReduceMotion = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(CHARITY_CATEGORIES[0].id);
  const [viewMode, setViewMode] = useState<"bar" | "donut" | "table">("bar");

  const maxCount = Math.max(...CHARITY_CATEGORIES.map((c) => c.subcategories.length));
  const totalSubcategories = CHARITY_CATEGORIES.reduce(
    (sum, c) => sum + c.subcategories.length,
    0
  );
  const activeCat =
    CHARITY_CATEGORIES.find((c) => c.id === hoveredId) || CHARITY_CATEGORIES[0];

  // Build SVG donut segments
  const radius = 82;
  const circumference = 2 * Math.PI * radius;
  const donutSegments = CHARITY_CATEGORIES.reduce<
    Array<{
      cat: (typeof CHARITY_CATEGORIES)[number];
      color: string;
      dashLength: number;
      dashOffset: number;
      pct: string;
    }>
  >((acc, cat, idx) => {
    const share = cat.subcategories.length / totalSubcategories;
    const segLength = share * circumference;
    const prevSum = acc.reduce((sum, s) => sum + s.dashLength, 0);
    acc.push({
      cat,
      color: CHART_PALETTE[idx % CHART_PALETTE.length],
      dashLength: segLength,
      dashOffset: -prevSum,
      pct: (share * 100).toFixed(1),
    });
    return acc;
  }, []);

  return (
    <div className="rounded-3xl bg-white border border-[#123C32]/12 shadow-[0_18px_50px_rgba(18,60,50,0.06)] p-6 sm:p-10">
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Switchable Bar / Donut / Accessible Table Visualization */}
        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#123C32]/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#EAF0E9] text-[#087D58] flex items-center justify-center">
                <BarChart3 className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-[#123C32]">
                  Charitable Mandate Scope ({totalSubcategories} Stated Focus Areas)
                </h3>
                <p className="text-xs text-[#252B29]/70">
                  Factual distribution of initiatives defined across our {CHARITY_CATEGORIES.length}{" "}
                  directory categories
                </p>
              </div>
            </div>

            {/* View Switcher */}
            <div
              role="group"
              aria-label="Chart view format"
              className="inline-flex rounded-xl bg-[#F8F7F2] p-1 border border-[#123C32]/10"
            >
              {[
                { id: "bar", label: "Bars", icon: BarChart3 },
                { id: "donut", label: "Ring", icon: PieChart },
                { id: "table", label: "Table", icon: Table2 },
              ].map((m) => {
                const Icon = m.icon;
                const active = viewMode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setViewMode(m.id as "bar" | "donut" | "table")}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      active
                        ? "bg-[#123C32] text-white shadow-xs"
                        : "text-[#123C32] hover:bg-white"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {viewMode === "bar" && (
            <figure
              aria-label="Bar chart of stated initiatives per charity category"
              className="space-y-3"
            >
              {CHARITY_CATEGORIES.map((cat, idx) => {
                const count = cat.subcategories.length;
                const pct = Math.round((count / maxCount) * 100);
                const isActive = activeCat.id === cat.id;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onMouseEnter={() => setHoveredId(cat.id)}
                    onFocus={() => setHoveredId(cat.id)}
                    onClick={() => setHoveredId(cat.id)}
                    className={`w-full text-left p-2.5 rounded-xl transition-colors ${
                      isActive ? "bg-[#F8F7F2] ring-1 ring-[#087D58]/25" : "hover:bg-[#F8F7F2]/60"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-semibold mb-1.5 gap-2">
                      <span className="text-[#123C32] truncate">
                        <span className="font-mono text-[#087D58] mr-1.5">{cat.number}.</span>
                        {cat.title}
                      </span>
                      <span className="font-mono font-bold text-[#087D58] shrink-0">
                        {count} initiatives
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-[#EAF0E9] overflow-hidden">
                      {shouldReduceMotion ? (
                        <div
                          style={{ width: `${pct}%` }}
                          className="h-full rounded-full bg-gradient-to-r from-[#123C32] via-[#087D58] to-[#C6A052]"
                        />
                      ) : (
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{
                            duration: 0.65,
                            delay: idx * 0.035,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="h-full rounded-full bg-gradient-to-r from-[#123C32] via-[#087D58] to-[#C6A052]"
                        />
                      )}
                    </div>
                  </button>
                );
              })}
              <figcaption className="text-[11px] text-[#252B29]/60 pt-2">
                Select any category bar to inspect its stated subcategories and objectives.
              </figcaption>
            </figure>
          )}

          {viewMode === "donut" && (
            <div className="grid sm:grid-cols-12 gap-6 items-center py-2">
              <div className="sm:col-span-6 flex justify-center">
                <svg
                  viewBox="0 0 240 240"
                  className="w-56 h-56"
                  role="img"
                  aria-label={`Ring chart showing share of stated initiatives across ${CHARITY_CATEGORIES.length} charity categories`}
                >
                  <g transform="rotate(-90 120 120)">
                    {donutSegments.map((seg) => {
                      const isActive = activeCat.id === seg.cat.id;
                      return (
                        <circle
                          key={seg.cat.id}
                          cx="120"
                          cy="120"
                          r={radius}
                          fill="transparent"
                          stroke={seg.color}
                          strokeWidth={isActive ? 32 : 26}
                          strokeDasharray={`${Math.max(seg.dashLength - 2, 1)} ${circumference}`}
                          strokeDashoffset={seg.dashOffset}
                          onClick={() => setHoveredId(seg.cat.id)}
                          className="cursor-pointer transition-all"
                        />
                      );
                    })}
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
                  <text
                    x="120"
                    y="148"
                    textAnchor="middle"
                    fill="#252B29"
                    fontSize="9"
                  >
                    of {totalSubcategories} areas
                  </text>
                </svg>
              </div>
              <div className="sm:col-span-6 space-y-1.5">
                {donutSegments.map((seg) => (
                  <button
                    key={seg.cat.id}
                    type="button"
                    onClick={() => setHoveredId(seg.cat.id)}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg text-xs text-left transition-colors ${
                      activeCat.id === seg.cat.id
                        ? "bg-[#EAF0E9] font-bold text-[#123C32]"
                        : "hover:bg-[#F8F7F2] text-[#252B29]"
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: seg.color }}
                        aria-hidden="true"
                      />
                      <span className="truncate">{seg.cat.title}</span>
                    </span>
                    <span className="font-mono shrink-0">{seg.pct}%</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {viewMode === "table" && (
            <div className="overflow-x-auto rounded-xl border border-[#123C32]/12">
              <table className="w-full text-xs sm:text-sm text-left">
                <caption className="sr-only">
                  Charitable categories and number of stated focus initiatives
                </caption>
                <thead className="bg-[#F8F7F2] text-[#123C32] text-xs uppercase">
                  <tr>
                    <th scope="col" className="p-3">
                      Code
                    </th>
                    <th scope="col" className="p-3">
                      Category
                    </th>
                    <th scope="col" className="p-3 text-right">
                      Stated Focus Areas
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {CHARITY_CATEGORIES.map((cat) => (
                    <tr
                      key={cat.id}
                      onClick={() => setHoveredId(cat.id)}
                      className={`border-t border-[#123C32]/10 cursor-pointer ${
                        activeCat.id === cat.id ? "bg-[#EAF0E9]/60 font-semibold" : "hover:bg-[#F8F7F2]"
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

        {/* Right: Live Detail Card for Selected Category */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCat.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl bg-[#F8F7F2] border border-[#C6A052]/40 overflow-hidden"
            >
              <div className="relative h-48">
                <Image
                  src={activeCat.image.src}
                  alt={activeCat.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 35vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#123C32]/70 via-transparent to-transparent"
                />
                <span className="absolute bottom-3 left-4 px-3 py-1 rounded-full bg-white/95 text-[11px] font-bold text-[#123C32]">
                  Category {activeCat.number} • {activeCat.subcategories.length} Subcategories
                </span>
              </div>

              <div className="p-6 space-y-4">
                <h4 className="font-display font-bold text-xl text-[#123C32]">
                  {activeCat.title}
                </h4>
                <p className="text-sm text-[#252B29]/85 leading-relaxed">
                  {activeCat.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {activeCat.subcategories.slice(0, 6).map((sub) => (
                    <span
                      key={sub}
                      className="px-2.5 py-1 rounded-md bg-white border border-[#123C32]/10 text-[11px] font-medium text-[#123C32]"
                    >
                      {sub}
                    </span>
                  ))}
                  {activeCat.subcategories.length > 6 && (
                    <span className="px-2.5 py-1 rounded-md bg-[#EAF0E9] text-[11px] font-bold text-[#087D58]">
                      +{activeCat.subcategories.length - 6} more
                    </span>
                  )}
                </div>
                <div className="pt-2 flex flex-wrap gap-4">
                  <Link
                    href={`/charity-services#${activeCat.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#087D58] hover:text-[#123C32]"
                  >
                    <span>Explore Category</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/funds-and-donations?purpose=${encodeURIComponent(
                      activeCat.donationCategory
                    )}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#8B6821] hover:text-[#123C32]"
                  >
                    <span>Fund This Area</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/**
 * Chart 2: Interactive Animated SVG Hub-and-Spoke Synergy Wheel for the 7 Institutional Pillars.
 */
export function PillarSynergyDiagram() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const activePillar = ABOUT_PILLARS[selectedIdx];

  const cx = 210;
  const cy = 210;
  const r = 142;

  const nodes = ABOUT_PILLARS.map((pillar, idx) => {
    const angle = (idx * 2 * Math.PI) / ABOUT_PILLARS.length - Math.PI / 2;
    return {
      ...pillar,
      idx,
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  });

  return (
    <div className="rounded-3xl bg-gradient-to-br from-white via-[#F8F7F2] to-[#EAF0E9]/70 border border-[#123C32]/12 p-6 sm:p-10 shadow-sm">
      <div className="grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 flex flex-col items-center">
          <svg
            viewBox="0 0 420 420"
            className="w-full max-w-[380px] h-auto select-none"
            role="img"
            aria-label="Interactive diagram of Scavex Uplift India Foundation's seven interconnected institutional pillars"
          >
            <circle
              cx={cx}
              cy={cy}
              r={r + 24}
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
            <circle cx={cx} cy={cy} r={68} fill="#FFFFFF" stroke="#C6A052" strokeWidth="2" />

            {nodes.map((node) => {
              const isSelected = node.idx === selectedIdx;
              return (
                <line
                  key={`line-${node.number}`}
                  x1={cx}
                  y1={cy}
                  x2={node.x}
                  y2={node.y}
                  stroke={isSelected ? "#087D58" : "#123C32"}
                  strokeOpacity={isSelected ? 0.9 : 0.16}
                  strokeWidth={isSelected ? 2.5 : 1.2}
                />
              );
            })}

            <text
              x={cx}
              y={cy - 8}
              textAnchor="middle"
              fill="#123C32"
              fontSize="13"
              fontWeight="800"
              letterSpacing="1.5"
            >
              SCAVEX
            </text>
            <text
              x={cx}
              y={cy + 9}
              textAnchor="middle"
              fill="#087D58"
              fontSize="9.5"
              fontWeight="700"
              letterSpacing="1.2"
            >
              7 PILLARS
            </text>
            <text x={cx} y={cy + 24} textAnchor="middle" fill="#8B6821" fontSize="8.5" fontWeight="600">
              SOCIAL IMPACT
            </text>

            {nodes.map((node) => {
              const isSelected = node.idx === selectedIdx;
              return (
                <g
                  key={node.number}
                  onClick={() => setSelectedIdx(node.idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedIdx(node.idx);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Select Pillar ${node.number}: ${node.title}`}
                  className="cursor-pointer outline-none"
                >
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isSelected ? 28 : 23}
                    fill={isSelected ? "#123C32" : "#FFFFFF"}
                    stroke={isSelected ? "#C6A052" : "#087D58"}
                    strokeWidth={isSelected ? 2.8 : 1.6}
                  />
                  <text
                    x={node.x}
                    y={node.y + 4}
                    textAnchor="middle"
                    fill={isSelected ? "#E9D8AE" : "#123C32"}
                    fontSize="12"
                    fontWeight="800"
                    fontFamily="monospace"
                  >
                    {node.number}
                  </text>
                </g>
              );
            })}
          </svg>
          <p className="text-xs text-[#252B29]/65 text-center mt-2">
            Select any numbered pillar node (01–07) to inspect its institutional mandate.
          </p>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <div className="flex flex-wrap gap-1.5">
            {ABOUT_PILLARS.map((p, idx) => (
              <button
                key={p.number}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
                  idx === selectedIdx
                    ? "bg-[#123C32] text-[#E9D8AE]"
                    : "bg-white border border-[#123C32]/15 text-[#123C32] hover:bg-[#EAF0E9]"
                }`}
              >
                {p.number}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activePillar.number}
              initial={shouldReduceMotion ? false : { opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, x: -8 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl bg-white border border-[#123C32]/12 p-6 sm:p-8 shadow-sm space-y-4"
            >
              <span className="inline-block px-3 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-xs font-bold uppercase tracking-wider">
                Pillar {activePillar.number} of 07
              </span>
              <h3 className="font-display font-bold text-2xl text-[#123C32]">
                {activePillar.title}
              </h3>
              <p className="text-sm sm:text-base text-[#252B29]/85 leading-relaxed">
                {activePillar.summary}
              </p>
              <ul className="space-y-2 pt-1">
                {activePillar.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#252B29]/85">
                    <CheckCircle2
                      className="w-4 h-4 text-[#087D58] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/**
 * Non-numeric institutional framework diagram illustrating how four cross-cutting
 * national development clusters reinforce long-term community progress.
 */
export function NationalFrameworkDiagram() {
  const clusters = [
    {
      code: "A",
      title: "Knowledge, Media & Scientific Curiosity",
      items: "Academic Education • Language Learning • Vocational Skills • Space & Life Sciences",
      href: "/charity-services#education-skill-development",
      color: "border-[#087D58]/30 bg-[#EAF0E9]/60",
    },
    {
      code: "B",
      title: "Ecology, Water & Sustainable Farming",
      items: "Forest & Resource Conservation • Climate Awareness • Farmer & Rural Advancement",
      href: "/charity-services#environmental-sustainability",
      color: "border-[#123C32]/20 bg-[#F8F7F2]",
    },
    {
      code: "C",
      title: "Women's Enterprise, Health & Relief",
      items: "Self-Employment Awareness • Preventive Health & Yoga • Disaster Relief Readiness",
      href: "/charity-services#women-welfare-entrepreneurship",
      color: "border-[#C6A052]/40 bg-[#FAF6EC]",
    },
    {
      code: "D",
      title: "Cultural Heritage & Grassroots Cricket",
      items: "Traditional Systems • Temple Support • Cricket Coaching & Sporting Infrastructure",
      href: "/charity-services#sports-yoga-cricket",
      color: "border-[#087D58]/25 bg-white",
    },
  ];

  return (
    <div className="rounded-3xl bg-white border border-[#123C32]/12 p-6 sm:p-10 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#123C32]/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FAF6EC] border border-[#C6A052]/40 text-[#8B6821] flex items-center justify-center">
            <Compass className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-display font-bold text-lg sm:text-xl text-[#123C32]">
              Integrated National Development Framework
            </h3>
            <p className="text-xs text-[#252B29]/70">
              Non-numeric architectural overview of how the foundation&apos;s charitable domains
              reinforce community resilience
            </p>
          </div>
        </div>
        <Link
          href="/charity-services"
          className="text-xs font-bold uppercase tracking-wider text-[#087D58] hover:text-[#123C32] shrink-0"
        >
          Full 10-Category Directory &rarr;
        </Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {clusters.map((c) => (
          <Link
            key={c.code}
            href={c.href}
            className={`group rounded-2xl p-5 border ${c.color} hover:shadow-md transition-all flex flex-col justify-between gap-4`}
          >
            <div className="space-y-2.5">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#123C32] text-[#E9D8AE] font-mono text-xs font-bold">
                {c.code}
              </span>
              <h4 className="font-display font-bold text-base text-[#123C32] group-hover:text-[#087D58] transition-colors">
                {c.title}
              </h4>
              <p className="text-xs text-[#252B29]/80 leading-relaxed">{c.items}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#087D58]">
              <span>View Objectives</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

/**
 * Chart 3: Interactive Donor Funding Accelerator Widget + Official Receipt Specimen Graphic.
 */
export function DonorFundingShowcase() {
  const [selectedAmount, setSelectedAmount] = useState<number>(2500);
  const [selectedCategory, setSelectedCategory] = useState<string>(DONATION_CATEGORIES[0].title);

  const activeCatObj =
    DONATION_CATEGORIES.find((c) => c.title === selectedCategory) || DONATION_CATEGORIES[0];

  const donateUrl = `/funds-and-donations?purpose=${encodeURIComponent(
    selectedCategory
  )}&amount=${selectedAmount}#donation-form`;

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-stretch">
      <div className="lg:col-span-7 rounded-3xl bg-white border border-[#C6A052]/45 shadow-[0_18px_50px_rgba(18,60,50,0.08)] p-6 sm:p-9 flex flex-col justify-between space-y-6 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#087D58] via-[#C6A052] to-[#123C32]"
        />

        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF0E9] text-[#087D58] text-xs font-bold uppercase tracking-wider">
              <HeartHandshake className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Direct Voluntary Support</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#123C32]/75">
              <Lock className="w-3.5 h-3.5 text-[#087D58]" aria-hidden="true" />
              <span>Razorpay Verified Gateway</span>
            </span>
          </div>

          <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#123C32]">
            Empower Our Charitable Mission Today
          </h3>
          <p className="text-sm sm:text-base text-[#252B29]/80 leading-relaxed">
            Choose a charitable area and suggested voluntary contribution below. Every verified
            contribution receives an instant downloadable PDF Donation Receipt.
          </p>

          <div className="space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#123C32]">
              1. Select Suggested Contribution (Or Enter Custom Amount on Next Step)
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
              {SUGGESTED_DONATION_AMOUNTS.map((amt) => {
                const active = selectedAmount === amt;
                return (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setSelectedAmount(amt)}
                    aria-pressed={active}
                    className={`min-h-[46px] px-3 py-2 rounded-xl text-sm font-bold transition-all ${
                      active
                        ? "bg-[#123C32] text-white shadow-md ring-2 ring-[#C6A052]/50"
                        : "bg-[#F8F7F2] text-[#123C32] border border-[#123C32]/12 hover:bg-[#EAF0E9]"
                    }`}
                  >
                    ₹{amt.toLocaleString("en-IN")}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5">
            <label
              htmlFor="home-quick-purpose"
              className="block text-xs font-bold uppercase tracking-wider text-[#123C32]"
            >
              2. Select Preferred Charitable Objective
            </label>
            <select
              id="home-quick-purpose"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="field-control font-medium"
            >
              {DONATION_CATEGORIES.map((c) => (
                <option key={c.id} value={c.title}>
                  {c.title}
                </option>
              ))}
            </select>
            <p className="text-xs text-[#252B29]/75 leading-relaxed">{activeCatObj.description}</p>
          </div>
        </div>

        <div className="pt-4 border-t border-[#123C32]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[#252B29]/60 font-bold">
              Selected Contribution
            </p>
            <p className="font-display font-bold text-2xl text-[#087D58]">
              ₹{selectedAmount.toLocaleString("en-IN")}
            </p>
          </div>
          <Link
            href={donateUrl}
            className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-xs sm:text-sm uppercase tracking-wider hover:opacity-95 transition-opacity shadow-md"
          >
            <span>Proceed to Contribute ₹{selectedAmount.toLocaleString("en-IN")}</span>
            <ArrowRight className="w-4 h-4 text-[#E9D8AE]" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#F8F7F2] via-white to-[#FAF6EC] border border-[#123C32]/12 p-6 sm:p-8 flex flex-col justify-between space-y-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#8B6821]">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Instant Verification</span>
            </span>
            <span className="text-[11px] font-mono font-semibold text-[#087D58]">PDF RECEIPT</span>
          </div>

          <div className="rounded-2xl bg-white border border-[#C6A052]/50 shadow-md overflow-hidden">
            <div className="bg-[#123C32] px-4 py-3 flex items-center justify-between">
              <div className="bg-white px-2 py-1 rounded">
                <Image
                  src="/images/scavex-logo.webp"
                  alt="Scavex Logo Preview on Receipt"
                  width={1560}
                  height={463}
                  className="h-4 w-auto object-contain"
                />
              </div>
              <span className="text-[10px] font-bold tracking-widest uppercase text-[#E9D8AE]">
                Official Receipt
              </span>
            </div>
            <div className="h-1 bg-[#C6A052]" />
            <div className="p-4 space-y-3 text-xs">
              <div className="flex justify-between items-center pb-2 border-b border-[#123C32]/10">
                <span className="text-[#252B29]/65">Specimen Reference</span>
                <span className="font-mono font-bold text-[#123C32]">SUIF-RCT-VERIFIED</span>
              </div>
              <div className="p-3 rounded-lg bg-[#EAF0E9]/70 flex items-center justify-between">
                <span className="font-semibold text-[#123C32]">Amount Acknowledged</span>
                <span className="font-display font-bold text-base text-[#087D58]">
                  ₹{selectedAmount.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="space-y-1 text-[11px] text-[#252B29]/75">
                <div className="flex justify-between">
                  <span>Purpose:</span>
                  <span className="font-semibold text-[#123C32] text-right truncate max-w-[180px]">
                    {selectedCategory}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Verification:</span>
                  <span className="font-semibold text-[#087D58]">Server HMAC + Razorpay</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-2.5 pt-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[#123C32]">
            4-Stage Contribution Safeguard
          </p>
          <ol className="grid grid-cols-2 gap-2.5 text-xs">
            {[
              { step: "01", label: "Server Order Validation", icon: Lock },
              { step: "02", label: "Razorpay Checkout", icon: HeartHandshake },
              { step: "03", label: "Cryptographic Verify", icon: ShieldCheck },
              { step: "04", label: "Official PDF Receipt", icon: FileCheck2 },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.step}
                  className="p-2.5 rounded-xl bg-white border border-[#123C32]/10 flex items-center gap-2"
                >
                  <Icon className="w-4 h-4 text-[#087D58] shrink-0" aria-hidden="true" />
                  <span className="font-semibold text-[#123C32] leading-tight">
                    <span className="font-mono text-[#8B6821] mr-1">{item.step}.</span>
                    {item.label}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
