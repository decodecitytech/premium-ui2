"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FolderKanban } from "lucide-react";
import { PROJECTS } from "@/data/studio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  RollingArrowLink,
  SplitSlantedButton,
} from "@/components/ui/SplitSlantedButton";
import { PartnerLogoSvg } from "@/components/ui/VektorLogo";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const featured = PROJECTS.filter((p) => p.featured);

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
          const targetScale = index === 0 ? 0.91 : 0.95;

          gsap.to(card, {
            scale: targetScale,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top 100px",
              end: "+=520",
              scrub: 0.8,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const stickyTops = ["lg:top-[80px]", "lg:top-[100px]", "lg:top-[120px]"];

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#121212] bg-square-grid-dark text-white py-16 md:py-[120px]"
    >
      <div className="vektor-container">
        <SectionHeader
          icon={<FolderKanban className="w-4 h-4" />}
          caption="OUR PROJECTS"
          dark
        />

        {/* Headline + CTA Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8 mb-10 md:mb-16">
          <h2 className="text-[30px] sm:text-[42px] md:text-[48px] leading-[1.16] tracking-[-0.02em] font-medium text-white max-w-[500px]">
            Projects with real things to prove and more
          </h2>

          <SplitSlantedButton
            href="/project"
            label="VIEW MORE PROJECTS"
            variant="light"
          />
        </div>

        {/* Sticky Stacking Cards */}
        <div className="flex flex-col gap-6">
          {featured.map((project, idx) => (
            <div
              key={project.slug}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className={`lg:sticky ${stickyTops[idx] ?? "lg:top-[120px]"} origin-top`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
                {/* Left Info Panel */}
                <div className="bg-[#161616] border border-white/[0.08] rounded-[12px] p-6 sm:p-10 md:p-12 flex flex-col justify-between min-h-[340px] lg:min-h-[494px]">
                  <div>
                    <div className="flex items-center justify-between gap-4 pb-5 border-b border-dashed border-white/12">
                      <div className="flex items-center gap-3">
                        <PartnerLogoSvg
                          variant={idx === 0 ? 3 : idx === 1 ? 0 : 5}
                          className="h-6 w-auto text-white"
                        />
                      </div>
                      <span className="font-mono text-[12px] md:text-[13px] tracking-[-0.01em] uppercase text-white/60">
                        {project.date}
                      </span>
                    </div>

                    <p className="mt-5 md:mt-6 text-[15px] md:text-[16px] leading-[23px] md:leading-[24px] text-white/70 pb-5 md:pb-6 border-b border-dashed border-white/12">
                      {project.summary}
                    </p>

                    <div className="mt-5 md:mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                      <div>
                        <span className="block font-mono text-[12px] uppercase text-white/45 mb-1.5">
                          SERVICE:
                        </span>
                        <span className="text-[15px] text-white font-medium">
                          {project.service}
                        </span>
                      </div>
                      <div>
                        <span className="block font-mono text-[12px] uppercase text-white/45 mb-1.5">
                          INDUSTRY:
                        </span>
                        <span className="text-[15px] text-white font-medium">
                          {project.industry}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 lg:mt-20">
                    <RollingArrowLink
                      href={`/projects/${project.slug}`}
                      label="VIEW DETAILS"
                      theme="light"
                      className="w-full sm:w-auto min-w-[200px]"
                    />
                  </div>
                </div>

                {/* Right Media Panel */}
                <div className="relative rounded-[12px] overflow-hidden min-h-[260px] lg:min-h-[494px] bg-[#161616] border border-white/[0.08]">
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
      </div>
    </section>
  );
}
