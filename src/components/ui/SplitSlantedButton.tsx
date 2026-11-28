import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

interface SplitSlantedButtonProps {
  href: string;
  label: string;
  variant?: "dark" | "light";
  className?: string;
}

/**
 * Recreates the signature two-piece slanted arrow + rolling mono pill CTA.
 */
export function SplitSlantedButton({
  href,
  label,
  variant = "dark",
  className = "",
}: SplitSlantedButtonProps) {
  const isDark = variant === "dark";

  return (
    <Link
      href={href}
      className={`group inline-flex items-stretch select-none ${className}`}
    >
      {/* Left slanted arrow block */}
      <span
        className={`slanted-arrow-box relative flex items-center justify-center w-12 h-12 -mr-[7px] rounded-l-[4px] overflow-hidden transition-colors duration-300 ${
          isDark
            ? "bg-[#121212] text-white group-hover:bg-[#f84022]"
            : "bg-white text-[#46ca83] group-hover:bg-[#f84022] group-hover:text-white"
        }`}
      >
        <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-8" />
        <ArrowRight className="w-4 h-4 absolute -translate-x-8 transition-transform duration-300 ease-out group-hover:translate-x-0" />
      </span>

      {/* Right slanted rolling text pill */}
      <span
        className={`slanted-label-box flex items-center justify-center h-12 pl-6 pr-6 rounded-r-[4px] font-mono text-[13px] font-medium uppercase tracking-[-0.01em] transition-colors duration-300 ${
          isDark
            ? "bg-[#121212] text-white"
            : "bg-white text-[#252424]"
        }`}
      >
        <span className="roll-text-wrap">
          <span className="roll-text-inner">{label}</span>
          <span className="roll-text-clone" aria-hidden="true">
            {label}
          </span>
        </span>
      </span>
    </Link>
  );
}

interface RollingArrowLinkProps {
  href: string;
  label: string;
  theme?: "light" | "dark" | "green-dark";
  className?: string;
}

/**
 * Underlined Geist Mono action link with sliding arrow box icon & rolling label.
 */
export function RollingArrowLink({
  href,
  label,
  theme = "light",
  className = "",
}: RollingArrowLinkProps) {
  const borderClass =
    theme === "dark"
      ? "border-[#252424]/25 text-[#252424] hover:border-[#f84022]"
      : theme === "green-dark"
        ? "border-[#252424]/25 text-[#252424] hover:border-[#46ca83]"
        : "border-white/30 text-white hover:border-white";

  const iconBgClass =
    theme === "green-dark"
      ? "bg-[#46ca83]/15 text-[#178a4e] border border-[#46ca83]/35"
      : theme === "dark"
        ? "bg-[#252424]/10 text-[#252424] border border-[#252424]/20"
        : "bg-white/10 text-white border border-white/25";

  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-between gap-4 pb-2.5 border-b transition-colors duration-300 font-mono text-[13px] font-medium uppercase tracking-[-0.01em] ${borderClass} ${className}`}
    >
      <span className="roll-text-wrap">
        <span className="roll-text-inner">{label}</span>
        <span className="roll-text-clone" aria-hidden="true">
          {label}
        </span>
      </span>
      <span
        className={`relative flex items-center justify-center w-6 h-6 rounded-[3px] overflow-hidden shrink-0 ${iconBgClass}`}
      >
        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 ease-out group-hover:translate-x-5 group-hover:-translate-y-5" />
        <ArrowUpRight className="w-3.5 h-3.5 absolute -translate-x-5 translate-y-5 transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0" />
      </span>
    </Link>
  );
}
