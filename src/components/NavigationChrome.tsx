"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft, ArrowUp, Check, Share2 } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href: string;
}

/**
 * Accessible breadcrumb trail using <nav aria-label="Breadcrumbs"><ol>...</ol></nav>
 * with decorative CSS slash separators hidden from screen readers.
 */
export function Breadcrumbs({
  items,
  fallbackHref = "/",
  fallbackLabel = "Back to Home",
}: {
  items: BreadcrumbItem[];
  fallbackHref?: string;
  fallbackLabel?: string;
}) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);

  const handleBack = () => {
    try {
      const ref = document.referrer;
      const sameOrigin = ref && new URL(ref).origin === window.location.origin;
      if (sameOrigin && window.history.length > 1) {
        router.back();
        return;
      }
    } catch {
      // Fallback to parent route
    }
    router.push(fallbackHref);
  };

  const handleShare = async () => {
    const shareData = {
      title: document.title,
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch {
      // User cancelled share dialog
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#123C32]/10">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg bg-white border border-[#123C32]/15 text-xs font-semibold text-[#123C32] hover:bg-[#EAF0E9] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-[#087D58]" aria-hidden="true" />
          <span>Back</span>
        </button>

        <nav aria-label="Breadcrumbs" className="breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs">
            {items.map((item, idx) => {
              const isCurrent = idx === items.length - 1;
              return (
                <li key={item.href} className="inline-flex items-center gap-1.5">
                  <Link
                    href={item.href}
                    aria-current={isCurrent ? "page" : undefined}
                    className={
                      isCurrent
                        ? "font-bold text-[#123C32] pointer-events-none"
                        : "text-[#252B29]/75 hover:text-[#087D58] underline underline-offset-2"
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>

      <button
        type="button"
        onClick={handleShare}
        aria-label="Share this page"
        className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg bg-white border border-[#123C32]/12 text-xs font-semibold text-[#123C32] hover:bg-[#F8F7F2] transition-colors"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-[#087D58]" aria-hidden="true" />
            <span className="text-[#087D58]">Link Copied</span>
          </>
        ) : (
          <>
            <Share2 className="w-3.5 h-3.5 text-[#087D58]" aria-hidden="true" />
            <span>Share</span>
          </>
        )}
      </button>
    </div>
  );
}

/**
 * Scroll-position-aware Back-to-Top button that keeps focus management safe.
 */
export function BackToTopButton() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    const main = document.getElementById("main-content");
    if (main) {
      main.focus({ preventScroll: true });
    }
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 min-h-[46px] px-4 py-2.5 rounded-full bg-white/95 backdrop-blur-md border border-[#C6A052]/60 text-[#123C32] text-xs font-bold uppercase tracking-wider shadow-[0_10px_30px_rgba(18,60,50,0.16)] hover:bg-[#123C32] hover:text-white transition-all duration-200 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <ArrowUp className="w-4 h-4 text-[#087D58]" aria-hidden="true" />
      <span className="hidden sm:inline">Top</span>
    </button>
  );
}
