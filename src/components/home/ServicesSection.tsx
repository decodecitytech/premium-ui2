"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { Layers } from "lucide-react";
import { SERVICES } from "@/data/studio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  RollingArrowLink,
  SplitSlantedButton,
} from "@/components/ui/SplitSlantedButton";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

export function ServicesSection({
  showViewAllButton = true,
}: {
  showViewAllButton?: boolean;
} = {}) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return;

      let split: SplitText | undefined;
      if (titleRef.current) {
        split = SplitText.create(titleRef.current, { type: "words,chars" });
        gsap.fromTo(
          split.chars,
          { color: "#979797" },
          {
            color: "#000000",
            stagger: 0.03,
            ease: "power1.in",
            scrollTrigger: {
              trigger: titleRef.current,
              start: "top 86%",
              end: "bottom 48%",
              scrub: 0.8,
            },
          }
        );
      }

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        rowRefs.current.forEach((row, index) => {
          if (!row) return;
          const isOdd = index % 2 === 0;
          gsap.fromTo(
            row,
            { xPercent: isOdd ? 22 : -22, opacity: 0.2 },
            {
              xPercent: 0,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: row,
                start: "top 95%",
                end: "top 45%",
                scrub: 1.5,
              },
            }
          );
        });
      });

      return () => {
        split?.revert();
        mm.revert();
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="bg-[#f2f2f2] py-16 md:py-[120px] overflow-x-clip"
    >
      <div className="vektor-container">
        <SectionHeader
          icon={<Layers className="w-4 h-4" />}
          caption="OUR SERVICES"
        />

        <div className="max-w-[996px] mb-12 md:mb-20">
          <h2
            ref={titleRef}
            className="text-[26px] sm:text-[38px] md:text-[44px] leading-[1.22] md:leading-[1.18] tracking-[-0.02em] font-medium text-[#979797] mb-8 md:mb-10"
          >
            Vektor is a creative digital agency that builds distinctive brands
            and digital experiences for the modern world.
          </h2>

          {showViewAllButton && (
            <SplitSlantedButton
              href="/service"
              label="VIEW ALL SERVICES"
              variant="dark"
            />
          )}
        </div>

        {/* 4 Alternating Staggered Service Cards */}
        <div className="flex flex-col gap-10">
          {SERVICES.map((service, idx) => {
            const isOdd = idx % 2 === 0; // 01, 03 right-shifted; 02, 04 left-shifted
            return (
              <div
                key={service.slug}
                ref={(el) => {
                  rowRefs.current[idx] = el;
                }}
                className={
                  isOdd
                    ? "lg:pl-[30%] xl:pl-[440px]"
                    : "lg:pr-[30%] xl:pr-[440px]"
                }
              >
                <div
                  className={`bg-white border border-[#ececec] rounded-[12px] p-2.5 grid grid-cols-1 gap-5 items-stretch ${
                    isOdd
                      ? "md:grid-cols-[240px_1fr]"
                      : "md:grid-cols-[1fr_240px]"
                  }`}
                >
                  {/* Editorial Photography */}
                  <div
                    className={`relative rounded-[8px] overflow-hidden min-h-[220px] md:min-h-[290px] bg-[#e9e8e4] ${
                      !isOdd ? "md:order-last" : ""
                    }`}
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      quality={90}
                      sizes="(max-width: 768px) 100vw, 240px"
                      className="object-cover"
                    />
                  </div>

                  {/* Content Panel */}
                  <div className="p-4 sm:p-6 flex flex-col justify-between gap-8">
                    <div className="grid grid-cols-1 sm:grid-cols-[1.25fr_1fr] gap-6 pb-6 border-b border-[#ececec]">
                      <div>
                        <span className="block font-mono text-[14px] text-[#f84022] mb-2">
                          {service.number}
                        </span>
                        <h3 className="text-[24px] leading-[32px] font-medium tracking-[-0.02em] text-[#252424] mb-3">
                          {service.title}
                        </h3>
                        <p className="text-[15px] leading-[22px] text-[#717171]">
                          {service.shortDesc}
                        </p>
                      </div>

                      <ul className="flex flex-col justify-center gap-2.5">
                        {service.tags.map((tag) => (
                          <li
                            key={tag}
                            className="flex items-center gap-2.5 font-mono text-[12px] uppercase tracking-[-0.01em] text-[#252424]"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#252424] shrink-0" />
                            <span>{tag}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <RollingArrowLink
                      href={`/services/${service.slug}`}
                      label="VIEW DETAILS"
                      theme="green-dark"
                      className="w-full sm:w-fit min-w-[180px]"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
