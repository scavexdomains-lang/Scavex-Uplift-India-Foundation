"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Fragment, useState } from "react";

export function BrandText({
  text,
  isHeading = false,
}: {
  text: string;
  isHeading?: boolean;
}) {
  const regex = /(Scavex Uplift India Foundation)/gi;
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, idx) =>
        part.toLowerCase() === "scavex uplift india foundation" ? (
          <span
            key={idx}
            className={`font-brand uppercase ${
              isHeading
                ? "text-[0.76em] tracking-[0.08em] text-[#087D58] inline-block"
                : "text-[0.85em] tracking-[0.08em] text-[#123C32]"
            }`}
          >
            {part}
          </span>
        ) : (
          <Fragment key={idx}>{part}</Fragment>
        )
      )}
    </>
  );
}

export function HeadingBox({
  eyebrow,
  title,
  description = "",
  align = "left",
  accent = "emerald",
  tag = "h2",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  accent?: "emerald" | "gold" | "forest";
  tag?: "h1" | "h2" | "h3";
}) {
  const isCentered = align === "center";
  const bar =
    accent === "gold"
      ? "from-[#C6A052] via-[#E9D8AE] to-[#087D58]"
      : accent === "forest"
        ? "from-[#123C32] via-[#087D58] to-[#C6A052]"
        : "from-[#087D58] via-[#123C32] to-[#C6A052]";
  const badge =
    accent === "gold"
      ? "bg-gradient-to-r from-[#FAF6EC] to-[#F4EAD2] text-[#8B6821] border-[#C6A052]/50"
      : "bg-gradient-to-r from-[#EAF0E9] to-[#DCE8DC] text-[#087D58] border-[#087D58]/30";
  const Tag = tag;

  return (
    <div
      className={`relative rounded-3xl bg-white border border-[#123C32]/14 shadow-[0_14px_42px_rgba(18,60,50,0.08)] p-6 sm:p-9 overflow-hidden ${
        isCentered ? "text-center mx-auto max-w-4xl" : "w-full"
      }`}
    >
      <div
        aria-hidden="true"
        className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${bar}`}
      />
      <div
        aria-hidden="true"
        className="absolute -right-12 -top-12 w-44 h-44 rounded-full bg-[#EAF0E9]/85 blur-2xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -left-10 -bottom-10 w-36 h-36 rounded-full bg-[#FAF6EC]/85 blur-2xl pointer-events-none"
      />
      <div className="relative z-10 space-y-3.5">
        <span
          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-[11px] font-bold uppercase tracking-[0.2em] shadow-2xs ${badge}`}
        >
          <span className="w-2 h-2 rounded-full bg-[#C6A052]" aria-hidden="true" />
          <span>{eyebrow}</span>
        </span>
        <Tag
          className={`font-display font-bold text-2xl sm:text-4xl lg:text-[42px] text-[#123C32] leading-[1.16] ${
            isCentered ? "" : "border-l-4 border-[#087D58] pl-4"
          }`}
        >
          <BrandText text={title} isHeading />
        </Tag>
        <div
          className={`h-[3px] w-24 bg-gradient-to-r from-[#087D58] via-[#C6A052] to-transparent rounded-full ${
            isCentered ? "mx-auto" : ""
          }`}
        />
        {description && (
          <p
            className={`text-sm sm:text-base text-[#252B29]/85 leading-relaxed pt-1 ${
              isCentered ? "max-w-2xl mx-auto" : ""
            }`}
          >
            <BrandText text={description} />
          </p>
        )}
      </div>
    </div>
  );
}

export function GuideBanner({
  badge,
  steps,
}: {
  badge: string;
  steps: string[];
}) {
  return (
    <div className="rounded-2xl bg-[#EAF0E9]/85 border border-[#087D58]/20 px-4 py-3.5 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs">
      <span className="inline-flex items-center gap-2 font-bold uppercase tracking-[0.14em] text-[#087D58] shrink-0">
        <span className="w-2 h-2 rounded-full bg-[#C6A052]" aria-hidden="true" />
        <span>{badge}</span>
      </span>
      <ol className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[#123C32]">
        {steps.map((st, idx) => (
          <li key={idx} className="inline-flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-white border border-[#087D58]/30 font-mono text-[10px] font-bold text-[#087D58] inline-flex items-center justify-center shrink-0">
              {idx + 1}
            </span>
            <span>{st}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Breadcrumbs({
  items,
  fallbackHref = "/",
}: {
  items: { label: string; href: string }[];
  fallbackHref?: string;
}) {
  const router = useRouter();
  const [shareLabel, setShareLabel] = useState("Share");

  const handleBack = () => {
    try {
      const ref = document.referrer;
      const sameOrigin = ref && new URL(ref).origin === window.location.origin;
      if (sameOrigin && window.history.length > 1) {
        router.back();
        return;
      }
    } catch {
      // fallback
    }
    router.push(fallbackHref);
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, url: window.location.href });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        setShareLabel("Link Copied");
        setTimeout(() => setShareLabel("Share"), 2500);
      }
    } catch {
      // ignore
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
          <span aria-hidden="true">&larr;</span>
          <span>Back</span>
        </button>
        <nav aria-label="Breadcrumbs" className="breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs">
            {items.map((item, idx) => {
              const isLast = idx === items.length - 1;
              return (
                <li key={item.href} className="inline-flex items-center gap-1.5">
                  <Link
                    href={item.href}
                    aria-current={isLast ? "page" : undefined}
                    className={
                      isLast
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
        <span>{shareLabel}</span>
      </button>
    </div>
  );
}
