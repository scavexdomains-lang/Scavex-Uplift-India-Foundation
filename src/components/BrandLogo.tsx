import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
  showSubline?: boolean;
}

export function BrandLogo({
  variant = "dark",
  compact = false,
  showSubline = true,
}: BrandLogoProps) {
  const isFramed = variant === "light";

  return (
    <span className="inline-flex items-center select-none">
      <span
        className={`inline-flex flex-col items-start ${
          isFramed
            ? "px-3 py-1.5 rounded-xl bg-white/95 shadow-sm border border-[#C6A052]/40"
            : ""
        }`}
      >
        <Image
          src="/images/scavex-logo.webp"
          alt="Scavex Uplift India Foundation Logo"
          width={1560}
          height={463}
          priority
          className={
            compact
              ? "h-7 sm:h-8 w-auto object-contain"
              : "h-8 sm:h-10 w-auto object-contain"
          }
        />
        {showSubline && (
          <span className="mt-0.5 text-[9.5px] sm:text-[10px] font-bold tracking-[0.22em] uppercase text-[#123C32]/85">
            Uplift India Foundation
          </span>
        )}
      </span>
    </span>
  );
}
