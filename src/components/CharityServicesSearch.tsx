"use client";

import React, { useMemo, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { CHARITY_CATEGORIES } from "@/data/foundation";

export function CharityServicesSearch() {
  const [query, setQuery] = useState("");
  const totalInitiatives = CHARITY_CATEGORIES.reduce((s, c) => s + c.subcategories.length, 0);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return CHARITY_CATEGORIES.map((cat) => {
      const catMatch =
        cat.title.toLowerCase().includes(q) || cat.description.toLowerCase().includes(q);
      const subMatches = cat.subcategories.filter((s) => s.toLowerCase().includes(q));
      if (!catMatch && subMatches.length === 0) return null;
      return {
        id: cat.id,
        number: cat.number,
        title: cat.title,
        subMatches: subMatches.length > 0 ? subMatches : cat.subcategories.slice(0, 3),
      };
    }).filter(Boolean) as Array<{
      id: string;
      number: string;
      title: string;
      subMatches: string[];
    }>;
  }, [query]);

  return (
    <search className="rounded-2xl bg-white border border-[#123C32]/15 p-5 sm:p-6 shadow-sm space-y-4">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="flex flex-col sm:flex-row sm:items-center gap-3"
      >
        <div className="relative flex-1">
          <Search
            className="w-4 h-4 text-[#087D58] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <label htmlFor="charity-directory-search" className="visually-hidden">
            Search charitable services and initiatives
          </label>
          <input
            id="charity-directory-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search initiatives (e.g., cricket, yoga, farming, language, space, women)..."
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            className="field-control pl-10 pr-10 text-sm"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full hover:bg-[#EAF0E9] flex items-center justify-center text-[#123C32]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
        <span className="text-xs font-semibold text-[#252B29]/70 shrink-0">
          {query.trim()
            ? `${matches.length} matching categor${matches.length === 1 ? "y" : "ies"}`
            : `${CHARITY_CATEGORIES.length} Categories • ${totalInitiatives} Initiatives`}
        </span>
      </form>

      {query.trim() && (
        <div aria-live="polite" className="pt-2 border-t border-[#123C32]/10">
          {matches.length === 0 ? (
            <p className="text-sm text-[#252B29]/75 py-2">
              No initiatives matched &ldquo;{query}&rdquo;. Try another keyword such as{" "}
              <em>education</em>, <em>yoga</em>, <em>farming</em>, <em>temple</em>, or{" "}
              <em>cricket</em>.
            </p>
          ) : (
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {matches.map((m) => (
                <li key={m.id}>
                  <a
                    href={`#${m.id}`}
                    className="block p-3.5 rounded-xl bg-[#F8F7F2] hover:bg-[#EAF0E9] border border-[#123C32]/10 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-bold text-sm text-[#123C32]">
                        {m.number}. {m.title}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#087D58] shrink-0" />
                    </div>
                    <p className="text-xs text-[#252B29]/75 mt-1 truncate">
                      {m.subMatches.join(" • ")}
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
