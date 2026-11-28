"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PartnersMarquee } from "@/components/home/PartnersMarquee";
import { ServicesSection } from "@/components/home/ServicesSection";
import { FaqSection } from "@/components/home/FaqSection";
import { CtaSection } from "@/components/home/CtaSection";
import { CoreValuesSection } from "@/components/shared/CoreValuesSection";
import { ProcessSection } from "@/components/shared/ProcessSection";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ServicePage() {
  const heroRef = useRef<HTMLElement>(null);
  const colRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return;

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
    },
    { scope: heroRef }
  );

  return (
    <main>
      {/* Full-Bleed Dark Service Hero */}
      <header
        ref={heroRef}
        className="relative h-[100svh] min-h-[680px] bg-[#0b0b0c] text-white overflow-hidden flex items-end justify-center"
      >
        <Image
          src="/images/service-2.jpg"
          alt="Kinetic light choreography representing Vektor digital craft"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/30 to-black/85" />
        <div className="absolute inset-0 bg-dot-matrix-light opacity-25 pointer-events-none" />

        <div className="vektor-container relative z-10 pb-24 md:pb-28 text-center">
          <span className="block font-mono text-[13px] uppercase tracking-wider text-[#f84022] mb-5">
            STUDIO CAPABILITIES
          </span>
          <h1 className="text-[36px] sm:text-[46px] md:text-[52px] leading-[1.12] tracking-[-0.03em] font-medium max-w-[600px] mx-auto">
            Everything your brand needs to move forward
          </h1>
        </div>

        {/* Stepped 5-Column Exit Curtain */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 grid grid-cols-5 items-end"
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

      <PartnersMarquee />
      <CoreValuesSection />
      <ServicesSection showViewAllButton={false} />
      <ProcessSection />
      <FaqSection />
      <CtaSection />
    </main>
  );
}
