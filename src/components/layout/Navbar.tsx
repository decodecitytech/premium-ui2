"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { VektorMark } from "@/components/ui/VektorLogo";
import { RollingArrowLink } from "@/components/ui/SplitSlantedButton";
import { BRAND } from "@/data/studio";

const NAV_COLUMNS = [
  {
    title: "MAIN PAGES",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Projects", href: "/project" },
      { label: "Service", href: "/service" },
      { label: "Pricing", href: "/pricing" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "INNER PAGES",
    links: [
      { label: "Careers", href: "/career" },
      { label: "Career Details", href: "/career/creative-technologist" },
      { label: "Project Details", href: "/projects/meridian" },
      { label: "Service Details", href: "/services/brand-strategy" },
      {
        label: "Blog Details",
        href: "/blogs/why-restraint-wins-in-digital-brand-architecture",
      },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "UTILITY PAGES",
    links: [
      { label: "Brand System", href: "/style-guide" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Orbital Case", href: "/projects/orbital" },
      { label: "Kinetix Case", href: "/projects/kinetix" },
      { label: "Motion Craft", href: "/services/motion-interaction" },
    ],
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Oxnod uses dark glass navbar over full-bleed dark heroes (/, /about, /service)
  // and crisp white pill navbar with vermilion hamburger on light-canvas pages
  const isDarkHeroRoute =
    pathname === "/" || pathname === "/about" || pathname === "/service";

  return (
    <header className="fixed top-0 left-0 right-0 z-[998] pointer-events-none">
      <div className="vektor-container relative pt-5 flex items-start justify-center">
        {/* Center Floating Pill + Mega-Dropdown */}
        <div className="w-full max-w-[540px] pointer-events-auto relative">
          <div
            className={`relative flex items-center justify-between px-4 py-3.5 rounded-[4px] border transition-colors duration-300 overflow-hidden ${
              isDarkHeroRoute
                ? "bg-black/28 backdrop-blur-md border-white/20 text-white"
                : "bg-white border-[#ececec] text-[#252424] shadow-sm"
            }`}
          >
            {isDarkHeroRoute && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_82%_50%,rgba(248,64,34,0.45),transparent_55%)]"
              />
            )}

            <Link
              href="/"
              className="relative z-10 flex items-center gap-2.5 shrink-0"
              aria-label="Vektor Studio Home"
            >
              <VektorMark className="w-7 h-7" invertLight={!isDarkHeroRoute} />
            </Link>

            <span
              className={`relative z-10 font-mono text-[11px] sm:text-[13px] tracking-[-0.01em] uppercase mx-auto pl-2 truncate ${
                isDarkHeroRoute ? "text-white/95" : "text-[#252424]"
              }`}
            >
              <span className="sm:hidden">{BRAND.handle}</span>
              <span className="hidden sm:inline">READY TO MAKE AN IMPACT</span>
            </span>

            {/* Animated 3-Line to X Hamburger Button */}
            <button
              type="button"
              onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
              aria-expanded={open}
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              className="relative z-10 w-8 h-8 flex flex-col items-center justify-center gap-[5px] cursor-pointer focus:outline-none"
            >
              <span
                className={`block w-5 h-[2px] transition-all duration-300 ease-out ${
                  isDarkHeroRoute ? "bg-white" : "bg-[#f84022]"
                } ${open ? "translate-y-[7px] rotate-45" : ""}`}
              />
              <span
                className={`block w-5 h-[2px] transition-all duration-200 ease-out ${
                  isDarkHeroRoute ? "bg-white" : "bg-[#f84022]"
                } ${open ? "opacity-0 scale-x-0" : "opacity-100"}`}
              />
              <span
                className={`block w-5 h-[2px] transition-all duration-300 ease-out ${
                  isDarkHeroRoute ? "bg-white" : "bg-[#f84022]"
                } ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
              />
            </button>
          </div>

          {/* 3-Column Glass / Light Mega-Dropdown */}
          <div
            className={`mt-2 rounded-[4px] border transition-all duration-400 origin-top ${
              isDarkHeroRoute
                ? "border-white/20 bg-[#121212]/92 backdrop-blur-[48px] text-white"
                : "border-[#ececec] bg-white/98 backdrop-blur-xl text-[#252424] shadow-xl"
            } ${
              open
                ? "opacity-100 scale-y-100 translate-y-0 pointer-events-auto max-h-[82vh] overflow-y-auto md:overflow-hidden"
                : "opacity-0 scale-y-95 -translate-y-2 pointer-events-none max-h-0 overflow-hidden"
            }`}
          >
            <div className="p-4 sm:p-5">
              {/* Mobile Quick Get In Touch Bar */}
              <Link
                href="/contact"
                onClick={() => setOpenPath(null)}
                className={`md:hidden mb-4 flex items-center justify-between gap-3 p-2.5 pr-4 rounded-[4px] border ${
                  isDarkHeroRoute
                    ? "bg-white/5 border-white/15 text-white"
                    : "bg-[#f7f7f7] border-[#ececec] text-[#252424]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="relative w-10 h-10 rounded-[3px] overflow-hidden shrink-0">
                    <Image
                      src="/images/nav-avatar.jpg"
                      alt="Contact Vektor Studio"
                      fill
                      sizes="40px"
                      className="object-cover object-top"
                    />
                  </span>
                  <span className="font-mono text-[12px] font-medium uppercase">
                    GET IN TOUCH
                  </span>
                </div>
                <span className="font-mono text-[11px] text-[#f84022]">→</span>
              </Link>

              <div
                className={`grid grid-cols-1 sm:grid-cols-3 border rounded-[4px] divide-y sm:divide-y-0 sm:divide-x ${
                  isDarkHeroRoute
                    ? "border-white/15 divide-white/15"
                    : "border-[#ececec] divide-[#ececec]"
                }`}
              >
                {NAV_COLUMNS.map((col) => (
                  <div key={col.title} className="p-3.5 sm:p-4 flex flex-col gap-2.5 sm:gap-3">
                    <span className="font-mono text-[11px] tracking-[0.04em] uppercase text-[#f84022]">
                      {col.title}
                    </span>
                    <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-3 gap-y-2">
                      {col.links.map((item) => {
                        const active = pathname === item.href;
                        return (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={() => setOpenPath(null)}
                              className={`group inline-block text-[14px] leading-5 transition-colors ${
                                active
                                  ? "text-[#f84022] font-medium"
                                  : isDarkHeroRoute
                                    ? "text-white/90 hover:text-white"
                                    : "text-[#252424] hover:text-[#f84022]"
                              }`}
                            >
                              <span className="roll-text-wrap">
                                <span className="roll-text-inner">
                                  {item.label}
                                </span>
                                <span
                                  className="roll-text-clone"
                                  aria-hidden="true"
                                >
                                  {item.label}
                                </span>
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-5">
                <RollingArrowLink
                  href="/contact"
                  label="START A PROJECT"
                  theme={isDarkHeroRoute ? "light" : "dark"}
                  className="w-full"
                />
              </div>

              <div
                className={`mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase ${
                  isDarkHeroRoute ? "text-white/50" : "text-[#717171]"
                }`}
              >
                <span>{BRAND.handle}</span>
                <span>{BRAND.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Top-Right Floating GET IN TOUCH CTA Pill */}
        <Link
          href="/contact"
          className="group pointer-events-auto hidden md:inline-flex items-center gap-3 absolute right-10 top-5 bg-white border border-[#ececec] rounded-[4px] p-[3px] pr-3.5 shadow-sm hover:border-[#f84022] transition-colors duration-300"
        >
          <span className="relative w-12 h-[48px] rounded-[3px] overflow-hidden bg-[#f84022] shrink-0">
            <Image
              src="/images/nav-avatar.jpg"
              alt="Contact Vektor Studio"
              fill
              sizes="48px"
              className="object-cover object-top"
            />
          </span>
          <span className="font-mono text-[13px] font-medium uppercase tracking-[-0.01em] text-[#252424]">
            <span className="roll-text-wrap">
              <span className="roll-text-inner">GET IN TOUCH</span>
              <span className="roll-text-clone" aria-hidden="true">
                GET IN TOUCH
              </span>
            </span>
          </span>
        </Link>
      </div>
    </header>
  );
}
