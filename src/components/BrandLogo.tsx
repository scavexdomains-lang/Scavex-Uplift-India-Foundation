import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
}

export function BrandLogo({ variant = "dark", compact = false }: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <span className="inline-flex items-center gap-3 select-none">
      {/* Custom Institutional Crest SVG */}
      <svg
        width={compact ? 36 : 42}
        height={compact ? 36 : 42}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle
          cx="24"
          cy="24"
          r="22"
          fill={isLight ? "#123C32" : "#123C32"}
          stroke="#C6A052"
          strokeWidth="1.6"
        />
        <circle
          cx="24"
          cy="24"
          r="17.5"
          stroke="#E9D8AE"
          strokeOpacity="0.45"
          strokeWidth="0.9"
        />
        {/* Rising architectural arch & leaf/flame uplift emblem */}
        <path
          d="M24 11C24 11 31 17.8 31 24.5C31 28.4 27.9 31.5 24 31.5C20.1 31.5 17 28.4 17 24.5C17 17.8 24 11 24 11Z"
          stroke="#C6A052"
          strokeWidth="1.6"
          fill="#087D58"
          fillOpacity="0.35"
        />
        <path
          d="M24 16.5V35"
          stroke="#E9D8AE"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M15 35.5C18.2 33.5 29.8 33.5 33 35.5"
          stroke="#C6A052"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col leading-tight">
        <span
          className={`font-display font-bold tracking-tight ${
            compact ? "text-sm sm:text-base" : "text-base sm:text-[17px]"
          } ${isLight ? "text-white" : "text-[#123C32]"}`}
        >
          SCAVEX UPLIFT
        </span>
        <span
          className={`text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase ${
            isLight ? "text-[#E9D8AE]" : "text-[#087D58]"
          }`}
        >
          India Foundation
        </span>
      </span>
    </span>
  );
}
