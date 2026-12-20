"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export function InstitutionalReveal({
  children,
  className = "",
  delay = 0,
  yOffset = 20,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HeroEntrance({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingBoxProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  accent?: "emerald" | "gold" | "forest";
  headingTag?: "h1" | "h2";
  className?: string;
}

const BRAND_REGEX = /(Scavex Uplift India Foundation)/gi;

function renderWithBrandFont(text: string, isHeading = false): React.ReactNode {
  const parts = text.split(BRAND_REGEX);
  if (parts.length === 1) return text;
  return parts.map((part, idx) =>
    part.toLowerCase() === "scavex uplift india foundation" ? (
      <span
        key={idx}
        className={`font-brand uppercase ${
          isHeading ? "text-[0.76em] tracking-[0.08em] text-[#087D58] inline-block" : "text-[0.85em] tracking-[0.08em] text-[#123C32]"
        }`}
      >
        {part}
      </span>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

/**
 * Animated highlighted institutional heading box used across sections for clear visual hierarchy.
 */
export function SectionHeadingBox({
  eyebrow,
  title,
  description,
  align = "left",
  accent = "emerald",
  headingTag = "h2",
  className = "",
}: SectionHeadingBoxProps) {
  const shouldReduceMotion = useReducedMotion();
  const isCentered = align === "center";
  const barColor =
    accent === "gold"
      ? "from-[#C6A052] via-[#E9D8AE] to-[#087D58]"
      : accent === "forest"
        ? "from-[#123C32] via-[#087D58] to-[#C6A052]"
        : "from-[#087D58] via-[#123C32] to-[#C6A052]";

  const badgeStyles =
    accent === "gold"
      ? "bg-[#FAF6EC] text-[#8B6821] border-[#C6A052]/40"
      : "bg-[#EAF0E9] text-[#087D58] border-[#087D58]/25";

  const HeadingTag = headingTag;

  const content = (
    <div
      className={`relative rounded-2xl bg-white/95 backdrop-blur-sm border border-[#123C32]/12 shadow-[0_10px_34px_rgba(18,60,50,0.06)] p-6 sm:p-8 overflow-hidden ${
        isCentered ? "text-center mx-auto max-w-3xl" : "max-w-3xl"
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${barColor}`}
      />
      <div
        aria-hidden="true"
        className="absolute -right-12 -top-12 w-36 h-36 rounded-full bg-[#EAF0E9]/80 blur-2xl pointer-events-none"
      />

      <div className="relative z-10 space-y-3">
        <span
          className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-[11px] font-bold uppercase tracking-[0.2em] ${badgeStyles}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#C6A052]" aria-hidden="true" />
          <span>{eyebrow}</span>
        </span>

        <HeadingTag className="font-display font-bold text-2xl sm:text-4xl lg:text-[42px] text-[#123C32] leading-[1.15]">
          {renderWithBrandFont(title, true)}
        </HeadingTag>

        {!shouldReduceMotion ? (
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: isCentered ? 0.5 : 0 }}
            className={`h-[2px] w-20 bg-gradient-to-r from-[#087D58] to-[#C6A052] rounded-full ${
              isCentered ? "mx-auto" : ""
            }`}
          />
        ) : (
          <div
            className={`h-[2px] w-20 bg-gradient-to-r from-[#087D58] to-[#C6A052] rounded-full ${
              isCentered ? "mx-auto" : ""
            }`}
          />
        )}

        {description && (
          <p className="text-sm sm:text-base text-[#252B29]/80 leading-relaxed pt-1">
            {renderWithBrandFont(description, false)}
          </p>
        )}
      </div>
    </div>
  );

  if (shouldReduceMotion) {
    return content;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {content}
    </motion.div>
  );
}

export function LogoHighlightBeacon({ children }: { children: React.ReactNode }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3 }}
    >
      {children}
    </motion.div>
  );
}
