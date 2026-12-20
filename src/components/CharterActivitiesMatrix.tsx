"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Layers, ShieldAlert } from "lucide-react";
import { CHARTER_CLAUSES } from "@/data/foundation";

export function CharterActivitiesMatrix() {
  const [selectedClause, setSelectedClause] = useState<string>("01");
  const [showAll, setShowAll] = useState<boolean>(false);
  const shouldReduceMotion = useReducedMotion();

  const visibleClauses = showAll
    ? CHARTER_CLAUSES
    : CHARTER_CLAUSES.filter((c) => c.clauseNumber === selectedClause);

  return (
    <div className="space-y-8">
      {/* Clause Navigation Controls + View All Toggle */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Official Foundation Charter Clauses"
          className="flex flex-wrap gap-2.5"
        >
          {CHARTER_CLAUSES.map((clause) => {
            const active = !showAll && selectedClause === clause.clauseNumber;
            return (
              <button
                key={clause.clauseNumber}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setShowAll(false);
                  setSelectedClause(clause.clauseNumber);
                }}
                className={`inline-flex items-center gap-2.5 min-h-[46px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  active
                    ? "bg-[#123C32] text-white shadow-md ring-2 ring-[#C6A052]/40"
                    : "bg-white text-[#123C32] border border-[#123C32]/15 hover:bg-[#EAF0E9]"
                }`}
              >
                <span
                  className={`px-2 py-0.5 rounded font-mono text-[11px] font-bold ${
                    active ? "bg-[#C6A052] text-[#123C32]" : "bg-[#EAF0E9] text-[#087D58]"
                  }`}
                >
                  {clause.clauseNumber}
                </span>
                <span>{clause.shortLabel}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          aria-pressed={showAll}
          className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-colors self-start lg:self-auto ${
            showAll
              ? "bg-[#087D58] text-white border-[#087D58]"
              : "bg-white text-[#123C32] border-[#123C32]/20 hover:bg-[#F8F7F2]"
          }`}
        >
          <Layers className="w-4 h-4" aria-hidden="true" />
          <span>{showAll ? "Showing All 4 Clauses" : "View All Clauses"}</span>
        </button>
      </div>

      {/* Structured Non-Dumped Graphical Clause Modules */}
      <AnimatePresence mode="wait">
        <motion.div
          key={showAll ? "all" : selectedClause}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-10"
        >
          {visibleClauses.map((clause) => (
            <div
              key={clause.clauseNumber}
              className="rounded-3xl bg-white border border-[#123C32]/12 shadow-[0_16px_44px_rgba(18,60,50,0.06)] overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="h-1 w-full bg-gradient-to-r from-[#087D58] via-[#C6A052] to-[#123C32]"
              />

              {/* Clause Header Strip */}
              <div className="px-6 py-6 sm:px-9 bg-[#F8F7F2] border-b border-[#123C32]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="inline-block font-mono text-xs font-bold uppercase tracking-widest text-[#087D58]">
                    Charter Object Clause {clause.clauseNumber}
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

              {/* Clean Modular Grid (Zero Paragraph Dumps) */}
              <div className="p-6 sm:p-9 grid md:grid-cols-2 gap-6">
                {clause.modules.map((mod) => (
                  <article
                    key={mod.code}
                    className="rounded-2xl bg-[#F8F7F2]/80 border border-[#123C32]/10 p-5 sm:p-6 flex flex-col justify-between gap-5 hover:bg-white hover:border-[#087D58]/30 hover:shadow-md transition-all"
                  >
                    <div className="space-y-4">
                      <div className="flex items-start gap-4">
                        <div className="relative w-20 h-20 rounded-xl overflow-hidden border border-[#123C32]/10 shrink-0 bg-[#EAF0E9]">
                          <Image
                            src={mod.image.src}
                            alt={mod.image.alt}
                            fill
                            loading="lazy"
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>
                        <div className="space-y-1">
                          <span className="inline-block font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#EAF0E9] text-[#087D58]">
                            OBJECT {mod.code}
                          </span>
                          <h4 className="font-display font-bold text-lg text-[#123C32] leading-snug">
                            {mod.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-[#252B29]/80 leading-relaxed">
                            {mod.summary}
                          </p>
                        </div>
                      </div>

                      {/* Scannable Activity Chips */}
                      <ul className="grid sm:grid-cols-2 gap-2">
                        {mod.activities.map((act) => (
                          <li
                            key={act}
                            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-[#123C32]/10 text-xs font-semibold text-[#123C32]"
                          >
                            <Check
                              className="w-3.5 h-3.5 text-[#087D58] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>

                      {mod.legalNote && (
                        <div className="px-3 py-2 rounded-lg bg-[#FAF6EC] border border-[#C6A052]/40 flex items-start gap-2 text-[11px] text-[#252B29]/80">
                          <ShieldAlert
                            className="w-3.5 h-3.5 text-[#93712A] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{mod.legalNote}</span>
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-[#123C32]/10 flex items-center justify-between">
                      <Link
                        href={mod.serviceHref}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#087D58] hover:text-[#123C32]"
                      >
                        <span>View Full Details</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                      <Link
                        href="/join-with-us"
                        className="text-[11px] font-semibold text-[#252B29]/70 hover:text-[#123C32] underline"
                      >
                        Participate
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
