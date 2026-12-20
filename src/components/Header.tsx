"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, HeartHandshake } from "lucide-react";
import { MAIN_NAV_ITEMS, SITE_META } from "@/data/foundation";
import { BrandLogo } from "./BrandLogo";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-xl border-b border-[#123C32]/12 shadow-[0_8px_30px_rgba(18,60,50,0.07)]"
            : "bg-white/80 backdrop-blur-md border-b border-[#123C32]/8"
        }`}
      >
        <div
          aria-hidden="true"
          className="h-[3px] w-full bg-gradient-to-r from-[#123C32] via-[#087D58] to-[#C6A052]"
        />
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-[72px] lg:h-[80px] flex items-center justify-between gap-4">
            {/* Left: Official SCAVEX Logo */}
            <Link
              href="/"
              className="shrink-0 rounded-lg py-1 focus-visible:outline-[#C6A052]"
              aria-label={`${SITE_META.name} — Home`}
            >
              <BrandLogo variant="dark" compact />
            </Link>

            {/* Centre: 7 Strict Navigation Links */}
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
                    className={`relative px-3.5 py-2 text-[13.5px] font-semibold whitespace-nowrap transition-all rounded-lg ${
                      isActive
                        ? "text-[#123C32] bg-[#EAF0E9] border border-[#087D58]/20 shadow-2xs"
                        : "text-[#252B29]/85 hover:text-[#123C32] hover:bg-[#F8F7F2]"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0.5 left-3.5 right-3.5 h-[2px] rounded-full bg-gradient-to-r from-[#087D58] to-[#C6A052]"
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
                className="hidden sm:inline-flex items-center gap-2 px-4 lg:px-5 py-2.5 rounded-lg text-xs lg:text-[13px] font-bold tracking-[0.06em] uppercase transition-all whitespace-nowrap bg-gradient-to-r from-[#123C32] to-[#087D58] text-white hover:from-[#087D58] hover:to-[#123C32] shadow-sm border border-[#C6A052]/30"
              >
                <span>SUPPORT OUR MISSION</span>
                <ArrowUpRight className="w-4 h-4 text-[#E9D8AE]" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={openDrawer}
                aria-label="Open navigation menu"
                aria-expanded={drawerOpen}
                aria-controls="mobile-nav-drawer"
                className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#123C32]/15 bg-[#F8F7F2] text-[#123C32] hover:bg-[#EAF0E9] transition-colors"
              >
                <Menu className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Bespoke Light Mobile Navigation Drawer (<dialog> native top-layer) */}
      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        onClose={() => setDrawerOpen(false)}
        onClick={handleBackdropClick}
        className="mobile-drawer"
      >
        <div className="ml-auto h-full w-full max-w-[390px] bg-[#F8F7F2] text-[#123C32] flex flex-col justify-between shadow-2xl border-l border-[#123C32]/10 mobile-drawer-panel">
          {/* Drawer Header */}
          <div className="flex items-center justify-between px-5 py-4 bg-white border-b border-[#123C32]/10">
            <Link href="/" onClick={closeDrawer} className="rounded-md">
              <BrandLogo variant="dark" compact />
            </Link>
            <button
              type="button"
              onClick={closeDrawer}
              autoFocus
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#123C32]/15 bg-[#F8F7F2] text-[#123C32] hover:bg-[#EAF0E9] transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Drawer Links */}
          <nav aria-label="Mobile Primary" className="flex-1 overflow-y-auto px-5 py-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#087D58] mb-3 px-2">
              Foundation Menu
            </p>
            <ul className="space-y-2">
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
                      className={`flex items-center justify-between min-h-[50px] px-4 py-2.5 rounded-xl text-[15.5px] font-semibold transition-colors ${
                        isActive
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
                      <ArrowUpRight className="w-4 h-4 text-[#C6A052]" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 p-4 rounded-xl bg-white border border-[#123C32]/10 space-y-1">
              <p className="font-brand text-[9px] uppercase text-[#123C32]">
                {SITE_META.name}
              </p>
              <p className="font-editorial italic text-sm text-[#087D58] font-semibold leading-relaxed">
                {SITE_META.tagline}
              </p>
            </div>
          </nav>

          {/* Sticky Thumb-Accessible Donation CTA */}
          <div className="p-5 bg-white border-t border-[#123C32]/10 space-y-3">
            <Link
              href="/funds-and-donations"
              onClick={closeDrawer}
              className="flex items-center justify-center gap-2.5 w-full min-h-[52px] px-5 py-3 rounded-xl bg-gradient-to-r from-[#123C32] to-[#087D58] text-white font-bold text-sm tracking-[0.06em] uppercase shadow-md"
            >
              <HeartHandshake className="w-5 h-5 text-[#E9D8AE]" aria-hidden="true" />
              <span>SUPPORT OUR MISSION</span>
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
    </>
  );
}
