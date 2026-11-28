"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { Sparkles } from "lucide-react";
import { ABOUT_STATS } from "@/data/studio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SplitSlantedButton } from "@/components/ui/SplitSlantedButton";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced || !statementRef.current) return;

      const split = SplitText.create(statementRef.current, {
        type: "words,chars",
      });

      gsap.fromTo(
        split.chars,
        { opacity: 0.18 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: "none",
          scrollTrigger: {
            trigger: statementRef.current,
            start: "top 85%",
            end: "bottom 42%",
            scrub: 1.5,
          },
        }
      );

      gsap.from("[data-about-stat]", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-about-stats]",
          start: "top 82%",
          once: true,
        },
      });

      return () => {
        split.revert();
      };
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="bg-[#f2f2f2] py-16 md:py-[120px]">
      <div className="vektor-container">
        <SectionHeader
          icon={<Sparkles className="w-4 h-4" />}
          caption="ABOUT US"
        />

        <div className="max-w-[996px]">
          <h2
            ref={statementRef}
            className="text-[26px] sm:text-[38px] md:text-[44px] leading-[1.22] md:leading-[1.18] tracking-[-0.02em] font-medium text-black mb-8 md:mb-10"
          >
            We&apos;re a creative digital agency shaping bold brands through
            strategy, design, technology, and meaningful digital experiences
            built for lasting impact.
          </h2>

          <SplitSlantedButton
            href="/about"
            label="LEARN MORE ABOUT US"
            variant="dark"
          />
        </div>

        <div
          data-about-stats
          className="mt-12 md:mt-20 ml-auto max-w-[560px] grid grid-cols-2 gap-x-6 md:gap-x-10 gap-y-7 md:gap-y-10"
        >
          {ABOUT_STATS.map((stat) => (
            <div
              key={stat.label}
              data-about-stat
              className="border-t border-[#dedede] pt-3.5 md:pt-4 flex flex-col gap-2 md:gap-3"
            >
              <span className="text-[14px] md:text-[15px] leading-[20px] md:leading-[22px] text-[#717171]">
                {stat.label}
              </span>
              <span className="text-[36px] md:text-[52px] leading-[40px] md:leading-[48px] font-medium tracking-[-0.03em] text-[#252424]">
                {stat.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
