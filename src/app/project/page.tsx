"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PROJECTS } from "@/data/studio";
import { RollingArrowLink } from "@/components/ui/SplitSlantedButton";
import { PartnerLogoSvg } from "@/components/ui/VektorLogo";
import { ClientStoriesSection } from "@/components/home/ClientStoriesSection";
import { CtaSection } from "@/components/home/CtaSection";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ProjectsPage() {
  const listRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        if (reduced) return;

        cardRefs.current.forEach((card, index) => {
          if (!card || index === cardRefs.current.length - 1) return;
          const targetScale = 0.86 + index * 0.025;
          gsap.to(card, {
            scale: targetScale,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top 90px",
              end: "+=480",
              scrub: 0.8,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: listRef }
  );

  const stickyTops = [
    "lg:top-[64px]",
    "lg:top-[82px]",
    "lg:top-[100px]",
    "lg:top-[118px]",
    "lg:top-[132px]",
    "lg:top-[146px]",
  ];

  return (
    <main className="bg-[#f2f2f2]">
      <header className="pt-28 md:pt-44 pb-10 md:pb-16">
        <div className="vektor-container">
          <h1 className="text-[32px] sm:text-[48px] md:text-[52px] leading-[1.14] md:leading-[1.12] tracking-[-0.03em] font-medium text-[#252424] text-center max-w-[600px] mx-auto">
            Work with something to prove, and more
          </h1>
        </div>
      </header>

      {/* Light-Mode Sticky Stacking Portfolio Stack */}
      <section ref={listRef} className="pb-24">
        <div className="vektor-container flex flex-col gap-6">
          {PROJECTS.map((project, idx) => (
            <div
              key={project.slug}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className={`lg:sticky ${stickyTops[idx] ?? "lg:top-[120px]"} origin-top`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
                {/* Light Info Card */}
                <div className="bg-white border border-[#ececec] rounded-[12px] p-7 sm:p-10 md:p-12 flex flex-col justify-between min-h-[420px] lg:min-h-[490px] shadow-sm">
                  <div>
                    <div className="flex items-center justify-between gap-4 pb-5 border-b border-dashed border-[#ececec]">
                      <PartnerLogoSvg
                        variant={idx}
                        className="h-6 w-auto text-[#252424]"
                      />
                      <span className="font-mono text-[13px] uppercase text-[#717171]">
                        {project.date}
                      </span>
                    </div>

                    <p className="mt-6 text-[16px] leading-[24px] text-[#717171] pb-6 border-b border-dashed border-[#ececec]">
                      {project.summary}
                    </p>

                    <div className="mt-5 md:mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                      <div>
                        <span className="block font-mono text-[12px] uppercase text-[#979797] mb-1.5">
                          SERVICE:
                        </span>
                        <span className="text-[15px] text-[#252424] font-medium">
                          {project.service}
                        </span>
                      </div>
                      <div>
                        <span className="block font-mono text-[12px] uppercase text-[#979797] mb-1.5">
                          INDUSTRY:
                        </span>
                        <span className="text-[15px] text-[#252424] font-medium">
                          {project.industry}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-12 lg:mt-20">
                    <RollingArrowLink
                      href={`/projects/${project.slug}`}
                      label="VIEW DETAILS"
                      theme="dark"
                      className="w-full sm:w-auto min-w-[200px]"
                    />
                  </div>
                </div>

                {/* Visual Panel */}
                <div className="relative rounded-[12px] overflow-hidden min-h-[300px] lg:min-h-[490px] bg-[#141416] border border-[#ececec]">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    quality={90}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ClientStoriesSection />
      <CtaSection />
    </main>
  );
}
