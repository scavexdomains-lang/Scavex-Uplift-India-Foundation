"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MAIN_NAV_ITEMS, SITE_META } from "@/data/foundation";

export default function SiteHeader() {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showBackTop, setShowBackTop] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      setScrolled(y > 24);
      setShowBackTop(y > 420);
      if (!reduced) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(docH > 0 ? Math.min(1, Math.max(0, y / docH)) : 0);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openDrawer = () => {
    const d = drawerRef.current;
    if (d && !d.open) {
      d.showModal();
      setDrawerOpen(true);
    }
  };

  const closeDrawer = () => {
    const d = drawerRef.current;
    if (d && d.open) {
      d.close();
      setDrawerOpen(false);
    }
  };

  const scrollToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    const main = document.getElementById("main-content");
    if (main) main.focus({ preventScroll: true });
  };

  return (
    <>
      <div
        id="scroll-progress"
        aria-hidden="true"
        style={{ transform: `scaleX(${progress})`, transformOrigin: "0% 50%" }}
        className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-gradient-to-r from-[#087D58] via-[#C6A052] to-[#123C32] pointer-events-none"
      />
      <header
        id="site-header"
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 backdrop-blur-md border-b border-[#123C32]/8 ${
          scrolled
            ? "bg-white/95 shadow-[0_8px_30px_rgba(18,60,50,0.07)]"
            : "bg-white/80"
        }`}
      >
        <div
          aria-hidden="true"
          className="h-[3px] w-full bg-gradient-to-r from-[#123C32] via-[#087D58] to-[#C6A052]"
        />
        <div className="max-w-[1380px] mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="h-[68px] sm:h-[74px] lg:h-[80px] flex items-center justify-between gap-2 sm:gap-4">
            <Link
              href="/"
              className="shrink-0 rounded-lg py-1 min-w-0"
              aria-label="Scavex Uplift India Foundation — Home"
            >
              <span className="inline-flex flex-col items-start">
                <img
                  src="/images/scavex-logo.webp"
                  alt="Scavex Uplift India Foundation Official Logo"
                  width={1560}
                  height={463}
                  className="h-6 sm:h-8 w-auto object-contain"
                />
                <span className="font-brand mt-0.5 sm:mt-1 text-[7px] sm:text-[9px] tracking-[0.12em] sm:tracking-[0.18em] uppercase text-[#123C32]">
                  UPLIFT INDIA FOUNDATION
                </span>
              </span>
            </Link>

            <nav aria-label="Primary" className="hidden xl:flex items-center gap-1">
              {MAIN_NAV_ITEMS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative px-2.5 2xl:px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap transition-all rounded-lg ${
                      active
                        ? "text-[#123C32] bg-[#EAF0E9] border border-[#087D58]/20 shadow-2xs"
                        : "text-[#252B29]/85 hover:text-[#123C32] hover:bg-[#F8F7F2]"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0.5 left-2.5 right-2.5 h-[2px] rounded-full bg-gradient-to-r from-[#087D58] to-[#C6A052]"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <Link
                href="/funds-and-donations"
                className="sm:hidden inline-flex items-center justify-center px-3 py-2 rounded-lg text-[11px] font-bold tracking-[0.06em] uppercase bg-gradient-to-r from-[#123C32] to-[#087D58] text-white shadow-sm border border-[#C6A052]/30"
              >
                DONATE
              </Link>
              <Link
                href="/funds-and-donations"
                className="hidden sm:inline-flex items-center gap-2 px-4 lg:px-5 py-2.5 rounded-lg text-xs lg:text-[13px] font-bold tracking-[0.06em] uppercase transition-all whitespace-nowrap bg-gradient-to-r from-[#123C32] to-[#087D58] text-white hover:from-[#087D58] hover:to-[#123C32] shadow-sm border border-[#C6A052]/30"
              >
                <span>SUPPORT OUR MISSION</span>
                <span aria-hidden="true" className="text-[#E9D8AE]">
                  &nearr;
                </span>
              </Link>
              <button
                type="button"
                onClick={openDrawer}
                aria-label="Open navigation menu"
                aria-expanded={drawerOpen}
                aria-controls="mobile-nav-drawer"
                className="xl:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-lg border border-[#123C32]/15 bg-[#F8F7F2] text-[#123C32] hover:bg-[#EAF0E9] transition-colors"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        className="mobile-drawer"
        onClose={() => setDrawerOpen(false)}
        onClick={(e) => {
          if (e.target === drawerRef.current) closeDrawer();
        }}
      >
        <div className="ml-auto h-full w-full max-w-[390px] bg-[#F8F7F2] text-[#123C32] flex flex-col justify-between shadow-2xl border-l border-[#123C32]/10 mobile-drawer-panel">
          <div className="flex items-center justify-between px-5 py-4 bg-white border-b border-[#123C32]/10">
            <Link href="/" onClick={closeDrawer} className="rounded-md">
              <span className="inline-flex flex-col items-start">
                <img
                  src="/images/scavex-logo.webp"
                  alt="Scavex Uplift India Foundation Logo"
                  width={1560}
                  height={463}
                  className="h-7 w-auto object-contain"
                />
                <span className="font-brand mt-1 text-[8px] tracking-[0.18em] uppercase text-[#123C32]">
                  UPLIFT INDIA FOUNDATION
                </span>
              </span>
            </Link>
            <button
              type="button"
              onClick={closeDrawer}
              autoFocus
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#123C32]/15 bg-[#F8F7F2] text-[#123C32] hover:bg-[#EAF0E9] transition-colors"
            >
              &times;
            </button>
          </div>
          <nav aria-label="Mobile Primary" className="flex-1 overflow-y-auto px-5 py-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#087D58] mb-3 px-2">
              Foundation Menu
            </p>
            <ul className="space-y-2">
              {MAIN_NAV_ITEMS.map((item, idx) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeDrawer}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center justify-between min-h-[50px] px-4 py-2.5 rounded-xl text-[15.5px] font-semibold transition-colors ${
                        active
                          ? "bg-white text-[#123C32] border border-[#087D58]/35 shadow-sm"
                          : "bg-white/60 text-[#252B29] hover:bg-white hover:text-[#123C32] border border-transparent"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-[11px] font-mono font-bold text-[#087D58]">
                          0{idx + 1}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      <span aria-hidden="true" className="text-[#C6A052]">
                        &nearr;
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-6 p-4 rounded-xl bg-white border border-[#123C32]/10 space-y-1">
              <p className="font-brand text-[9px] uppercase text-[#123C32]">{SITE_META.name}</p>
              <p className="font-editorial italic text-sm text-[#087D58] font-semibold leading-relaxed">
                {SITE_META.tagline}
              </p>
            </div>
          </nav>
          <div className="p-5 bg-white border-t border-[#123C32]/10 space-y-3">
            <Link
              href="/funds-and-donations"
              onClick={closeDrawer}
              className="flex items-center justify-center gap-2.5 w-full min-h-[52px] px-5 py-3 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-sm tracking-[0.06em] uppercase shadow-md"
            >
              SUPPORT OUR MISSION
            </Link>
            <Link
              href="/policies"
              onClick={closeDrawer}
              className="block text-center text-xs font-medium text-[#252B29]/70 hover:text-[#123C32] py-1"
            >
              Policies, Governance &amp; Disclosures
            </Link>
          </div>
        </div>
      </dialog>

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        aria-hidden={!showBackTop}
        tabIndex={showBackTop ? 0 : -1}
        className={`fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 min-h-[46px] px-4 py-2.5 rounded-full bg-white/95 backdrop-blur-md border border-[#C6A052]/60 text-[#123C32] text-xs font-bold uppercase tracking-wider shadow-[0_10px_30px_rgba(18,60,50,0.16)] hover:bg-[#123C32] hover:text-white transition-all duration-200 ${
          showBackTop
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <span aria-hidden="true">&uarr;</span>
        <span className="hidden sm:inline">Top</span>
      </button>
    </>
  );
}
