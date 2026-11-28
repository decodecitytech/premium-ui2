"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Pause, Play, Plus } from "lucide-react";
import { BRAND, HERO_CAPABILITIES } from "@/data/studio";
import { VektorHeroWordmark } from "@/components/ui/VektorLogo";
import { RollingArrowLink } from "@/components/ui/SplitSlantedButton";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const colRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [paused, setPaused] = useState(false);
  const [cardOpen, setCardOpen] = useState(false);

  useGSAP(
    () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return;

      // Initial editorial entrance
      gsap.from("[data-hero-load]", {
        y: 42,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
        delay: 0.15,
      });

      // Signature 5-column stepped pyramid exit curtain on scroll
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const targetHeights = ["20rem", "30rem", "45rem", "30rem", "20rem"];
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });

        colRefs.current.forEach((col, i) => {
          if (!col) return;
          tl.to(col, { height: targetHeights[i], ease: "none" }, 0);
        });
      });

      mm.add("(max-width: 767px)", () => {
        const mobileHeights = ["9rem", "14rem", "20rem", "14rem", "9rem"];
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });

        colRefs.current.forEach((col, i) => {
          if (!col) return;
          tl.to(col, { height: mobileHeights[i], ease: "none" }, 0);
        });
      });

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  return (
    <header
      ref={heroRef}
      className="relative h-[100svh] min-h-[640px] md:min-h-[700px] w-full overflow-hidden bg-[#0a0a0c] text-white flex flex-col justify-between"
    >
      {/* Ambient Glowing Botanical Artwork + Ken Burns Drift */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div
          className={`relative w-full h-full animate-ken-burns ${
            paused ? "animate-ken-burns-paused" : ""
          }`}
        >
          <Image
            src="/images/hero-tulip.jpg"
            alt="Luminous vermilion glass botanical sculpture"
            fill
            priority
            quality={90}
            sizes="100vw"
            className="object-cover object-center opacity-95"
          />
        </div>
        {/* Vignette + Dot Matrix Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/45" />
        <div className="absolute inset-0 bg-dot-matrix-light opacity-30 pointer-events-none" />
      </div>

      {/* Main Content Grid */}
      <div className="vektor-container relative z-10 flex-1 flex flex-col justify-between pt-24 md:pt-32 pb-0">
        {/* Top Row: Left Audit Statement + Right Collapsible ORBITAL Card */}
        <div className="flex flex-col md:flex-row items-start justify-between gap-5 md:gap-8">
          <div data-hero-load className="max-w-[290px]">
            <h1 className="text-[19px] md:text-[20px] leading-[26px] md:leading-[28px] font-medium tracking-[-0.02em] text-white mb-4 md:mb-5">
              Get a free audit of your brand, website, or marketing.
            </h1>
            <RollingArrowLink
              href="/contact?intent=audit"
              label="REQUEST FREE AUDIT"
              theme="light"
            />
          </div>

          {/* Interactive Collapsible Project Mini-Card */}
          <div
            data-hero-load
            className="w-full max-w-[230px] md:max-w-none md:w-[216px] rounded-[4px] border border-white/20 bg-black/50 backdrop-blur-md overflow-hidden transition-all duration-300"
          >
            <div className="flex items-center justify-between px-3.5 py-2.5">
              <span className="font-mono text-[12px] tracking-[0.04em] uppercase text-white">
                ORBITAL
              </span>
              <button
                type="button"
                onClick={() => setCardOpen((prev) => !prev)}
                aria-expanded={cardOpen}
                aria-label={cardOpen ? "Collapse Orbital preview" : "Expand Orbital preview"}
                className="w-7 h-7 rounded-full border border-white/25 flex items-center justify-center text-white hover:border-[#f84022] hover:bg-[#f84022] transition-colors cursor-pointer"
              >
                <Plus
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    cardOpen ? "rotate-45" : "rotate-0"
                  }`}
                />
              </button>
            </div>

            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                cardOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <Link
                  href="/projects/orbital"
                  className="block p-2 pt-0 group"
                >
                  <div className="relative h-36 rounded-[4px] overflow-hidden border border-white/10 bg-[#141416]">
                    <Image
                      src="/images/project-3.jpg"
                      alt="Orbital spatial compute case study"
                      fill
                      sizes="200px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute bottom-2 left-2.5 font-mono text-[10px] uppercase tracking-wider text-white/90 bg-black/65 px-2 py-0.5 rounded">
                      VIEW CASE →
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Mid Info Ruler + 4 Crosshairs */}
        <div data-hero-load className="my-auto pt-4 md:pt-8 flex flex-col gap-5 md:gap-8">
          <div className="flex items-center justify-end gap-3 font-mono text-[13px] tracking-[-0.01em] text-white/90">
            <span>{BRAND.year}</span>
            <svg
              width="36"
              height="14"
              viewBox="0 0 36 14"
              fill="none"
              aria-hidden="true"
              className="text-white/75"
            >
              <line x1="0" y1="7" x2="36" y2="7" stroke="currentColor" strokeWidth="1" />
              <line x1="6" y1="3" x2="6" y2="11" stroke="currentColor" strokeWidth="1" />
              <line x1="14" y1="4" x2="14" y2="10" stroke="currentColor" strokeWidth="1" />
              <line x1="22" y1="4" x2="22" y2="10" stroke="currentColor" strokeWidth="1" />
              <line x1="30" y1="3" x2="30" y2="11" stroke="currentColor" strokeWidth="1" />
            </svg>
            <span>20&apos;</span>
          </div>

          <div className="flex items-center justify-between text-white/75 font-mono text-[18px] leading-none select-none">
            <span>+</span>
            <span>+</span>
            <span>+</span>
            <span>+</span>
          </div>
        </div>

        {/* Bottom Row: Giant SVG Wordmark + Capabilities Stack */}
        <div
          data-hero-load
          className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 md:gap-6 pb-5 md:pb-2"
        >
          <div className="w-full max-w-[980px] -mb-1 md:-mb-5">
            <VektorHeroWordmark className="w-full h-auto select-none" />
          </div>

          <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 pb-1 pr-12 md:pr-0 md:flex md:flex-col md:gap-2 md:pb-8 shrink-0">
            {HERO_CAPABILITIES.map((cap) => (
              <li
                key={cap}
                className="font-mono text-[11px] md:text-[13px] leading-[16px] md:leading-[18px] tracking-[-0.01em] uppercase text-white/90"
              >
                {cap}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom-Right Ambient Motion Pause/Play Toggle */}
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Play ambient motion" : "Pause ambient motion"}
        className="absolute right-4 bottom-4 z-20 w-9 h-9 rounded-full border border-white/25 bg-black/50 backdrop-blur-md text-white flex items-center justify-center hover:border-[#f84022] hover:bg-[#f84022] transition-colors cursor-pointer"
      >
        {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
      </button>

      {/* Stepped 5-Column Scroll Exit Curtain (#f2f2f2) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 grid grid-cols-5 items-end"
      >
        {[0, 1, 2, 3, 4].map((index) => (
          <div
            key={index}
            ref={(el) => {
              colRefs.current[index] = el;
            }}
            className="w-full bg-[#f2f2f2]"
            style={{ height: 0 }}
          />
        ))}
      </div>
    </header>
  );
}
