import React from "react";

interface SectionHeaderProps {
  icon: React.ReactNode;
  caption: string;
  handle?: string;
  dark?: boolean;
  className?: string;
}

/**
 * Standard Oxnod-pattern section divider bar: 1px hairline border top,
 * left vermilion icon + Geist Mono uppercase caption, right @VEKTORSTUDIO tag.
 */
export function SectionHeader({
  icon,
  caption,
  handle = "@VEKTORSTUDIO",
  dark = false,
  className = "",
}: SectionHeaderProps) {
  return (
    <div
      data-anim="caption"
      className={`flex items-center justify-between pt-3 mb-10 border-t ${
        dark
          ? "border-white/12 text-white"
          : "border-[#e2e2e2] text-[#252424]"
      } ${className}`}
    >
      <div className="flex items-center gap-2.5">
        <span className="text-[#f84022] flex items-center justify-center shrink-0">
          {icon}
        </span>
        <span className="font-mono text-[14px] leading-[18px] tracking-[-0.01em] uppercase font-medium">
          {caption}
        </span>
      </div>
      <span
        className={`font-mono text-[14px] leading-[18px] tracking-[-0.01em] uppercase ${
          dark ? "text-white/70" : "text-[#717171]"
        }`}
      >
        {handle}
      </span>
    </div>
  );
}
