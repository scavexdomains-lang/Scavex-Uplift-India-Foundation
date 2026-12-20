"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, HeartHandshake } from "lucide-react";
import { MAIN_NAV_ITEMS, SITE_META } from "@/data/foundation";
import { BrandLogo } from "./BrandLogo";

const HERO_DARK_ROUTES = new Set([
  "/",
  "/about",
  "/charity-services",
  "/funds-and-donations",
  "/join-with-us",
]);

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const hasDarkHero = HERO_DARK_ROUTES.has(pathname);
  const isTransparent = hasDarkHero && !scrolled;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile drawer automatically on route change
  useEffect(() => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
      setDrawerOpen(false);
    }
  }, [pathname]);

  const openDrawer = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
      setDrawerOpen(true);
    }
  };

  const closeDrawer = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (dialog.open) {
      dialog.close();
      setDrawerOpen(false);
    }
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      closeDrawer();
    }
  };

  // Hide public header on internal /admin route
  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          isTransparent
            ? "bg-gradient-to-b from-[#0C2A23]/80 via-[#0C2A23]/45 to-transparent text-white"
            : "bg-white/95 backdrop-blur-md text-[#252B29] border-b border-[#123C32]/10 shadow-[0_4px_24px_rgba(18,60,50,0.06)]"
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-[74px] lg:h-[82px] flex items-center justify-between gap-4">
            {/* Left: Foundation Logo */}
            <Link
              href="/"
              className="shrink-0 rounded-md focus-visible:outline-[#C6A052]"
              aria-label={`${SITE_META.name} — Home`}
            >
              <BrandLogo variant={isTransparent ? "light" : "dark"} compact />
            </Link>

            {/* Centre: 7 Strict Navigation Links (Desktop) */}
            <nav aria-label="Primary" className="hidden xl:flex items-center gap-1">
              {MAIN_NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative px-3 py-2 text-[13.5px] font-medium whitespace-nowrap transition-colors rounded-md ${
                      isTransparent
                        ? isActive
                          ? "text-[#E9D8AE] font-semibold"
                          : "text-white/90 hover:text-[#E9D8AE] hover:bg-white/10"
                        : isActive
                          ? "text-[#123C32] font-semibold bg-[#EAF0E9]/80"
                          : "text-[#252B29] hover:text-[#123C32] hover:bg-[#F8F7F2]"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full ${
                          isTransparent ? "bg-[#C6A052]" : "bg-[#087D58]"
                        }`}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Prominent CTA + Mobile Trigger */}
            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/funds-and-donations"
                className={`hidden sm:inline-flex items-center gap-2 px-4 lg:px-5 py-2.5 rounded-md text-xs lg:text-[13px] font-bold tracking-[0.06em] uppercase transition-all whitespace-nowrap ${
                  isTransparent
                    ? "bg-[#C6A052] text-[#123C32] hover:bg-[#E9D8AE] shadow-sm"
                    : "bg-[#123C32] text-white hover:bg-[#087D58] shadow-sm"
                }`}
              >
                <span>SUPPORT OUR MISSION</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={openDrawer}
                aria-label="Open navigation menu"
                aria-expanded={drawerOpen}
                aria-controls="mobile-nav-drawer"
                className={`xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border transition-colors ${
                  isTransparent
                    ? "border-white/25 bg-white/10 text-white hover:bg-white/20"
                    : "border-[#123C32]/20 bg-[#F8F7F2] text-[#123C32] hover:bg-[#EAF0E9]"
                }`}
              >
                <Menu className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Bespoke Mobile Navigation Drawer (<dialog> native top-layer) */}
      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        onClose={() => setDrawerOpen(false)}
        onClick={handleBackdropClick}
        className="mobile-drawer"
      >
        <div className="ml-auto h-full w-full max-w-[390px] bg-[#123C32] text-white flex flex-col justify-between shadow-2xl mobile-drawer-panel">
          {/* Drawer Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
            <Link href="/" onClick={closeDrawer} className="rounded-md">
              <BrandLogo variant="light" compact />
            </Link>
            <button
              type="button"
              onClick={closeDrawer}
              autoFocus
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-white/20 bg-white/5 text-white hover:bg-white/15 transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Drawer Links — generous thumb targets */}
          <nav aria-label="Mobile Primary" className="flex-1 overflow-y-auto px-5 py-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E9D8AE] mb-3 px-2">
              Navigation
            </p>
            <ul className="space-y-1.5">
              {MAIN_NAV_ITEMS.map((item, idx) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeDrawer}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex items-center justify-between min-h-[50px] px-3.5 py-2.5 rounded-lg text-[16px] font-medium transition-colors ${
                        isActive
                          ? "bg-[#087D58] text-white border border-[#C6A052]/50"
                          : "text-white/90 hover:bg-white/10 hover:text-[#E9D8AE]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-[11px] font-mono text-[#C6A052]">
                          0{idx + 1}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#E9D8AE]/75" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 pt-5 border-t border-white/10 px-2">
              <p className="text-xs text-[#E9D8AE]/90 leading-relaxed">
                {SITE_META.tagline}
              </p>
            </div>
          </nav>

          {/* Sticky Thumb-Accessible Donation CTA */}
          <div className="p-5 bg-[#0C2A23] border-t border-white/10 space-y-3">
            <Link
              href="/funds-and-donations"
              onClick={closeDrawer}
              className="flex items-center justify-center gap-2.5 w-full min-h-[52px] px-5 py-3 rounded-lg bg-[#C6A052] text-[#123C32] font-bold text-sm tracking-[0.06em] uppercase hover:bg-[#E9D8AE] transition-colors"
            >
              <HeartHandshake className="w-5 h-5" aria-hidden="true" />
              <span>SUPPORT OUR MISSION</span>
            </Link>
            <Link
              href="/policies"
              onClick={closeDrawer}
              className="block text-center text-xs text-white/70 hover:text-[#E9D8AE] py-1"
            >
              Policies, Governance &amp; Disclosures
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
