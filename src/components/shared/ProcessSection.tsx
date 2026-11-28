"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Workflow } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STEPS = [
  {
    step: "STEP 01",
    title: "Discover & Audit",
    body: "Align on market positioning, buyer friction, and the strategic wedge that sets your brand apart.",
  },
  {
    step: "STEP 02",
    title: "Architect & Direct",
    body: "Shape typography, visual identity, modular wireframes, and kinetic motion storyboards.",
  },
  {
    step: "STEP 03",
    title: "Craft & Engineer",
    body: "Build responsive Next.js digital flagships with GSAP ScrollTrigger precision and 60fps polish.",
  },
  {
    step: "STEP 04",
    title: "Launch & Scale",
    body: "Deploy globally, calibrate performance, and evolve through continuous creative retainer sprints.",
  },
];

export function ProcessSection() {
  const wrapRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        if (reduced) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.5,
          },
        });

        // Sequentially reveal cards 2, 3, and 4 upward
        [1, 2, 3].forEach((idx, order) => {
          const card = cardRefs.current[idx];
          if (!card) return;
          tl.fromTo(
            card,
            { yPercent: 120, opacity: 0 },
            { yPercent: 0, opacity: 1, ease: "power2.out" },
            order * 0.35
          );
        });
      });

      return () => mm.revert();
    },
    { scope: wrapRef }
  );

  return (
    <section
      ref={wrapRef}
      className="relative bg-[#121212] bg-square-grid-dark text-white lg:min-h-[210svh]"
    >
      <div className="lg:sticky lg:top-0 lg:min-h-screen flex items-center py-24 overflow-hidden">
        <div className="vektor-container w-full">
          <SectionHeader
            icon={<Workflow className="w-4 h-4" />}
            caption="OUR PROCESS"
            dark
          />

          <h2 className="text-[34px] sm:text-[42px] md:text-[48px] leading-[1.16] tracking-[-0.02em] font-medium text-white text-center max-w-[540px] mx-auto mb-14">
            From first thought to final form.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {STEPS.map((item, idx) => (
              <div
                key={item.step}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="bg-[#161616] border border-white/[0.06] border-t border-t-[#f84022] rounded-[8px] p-7 min-h-[280px] flex flex-col justify-between"
              >
                <span className="font-mono text-[13px] uppercase text-[#f84022]">
                  {item.step}
                </span>

                <div>
                  <h3 className="text-[22px] leading-[28px] font-medium tracking-[-0.02em] text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-[22px] text-white/70">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
