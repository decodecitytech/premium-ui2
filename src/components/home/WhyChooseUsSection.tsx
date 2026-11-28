"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Award, Star } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PartnerLogoSvg } from "@/components/ui/VektorLogo";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const TEAM_AVATARS = [
  { name: "Julian Mercer", src: "/images/founder.jpg" },
  { name: "Nadia Kowalski", src: "/images/team-nadia.jpg" },
  { name: "Soren Lindqvist", src: "/images/team-soren.jpg" },
  { name: "Elena Vance", src: "/images/client-1.jpg" },
  { name: "Marcus Thorne", src: "/images/client-2.jpg" },
  { name: "Claire Lin", src: "/images/client-3.jpg" },
];

export function WhyChooseUsSection() {
  const wrapRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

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
            trigger: stageRef.current,
            start: "top 85%",
            end: "center 42%",
            scrub: 0.9,
          },
        });

        tl.to(
          leftDoorRef.current,
          { xPercent: -102, ease: "power2.inOut" },
          0
        )
          .to(
            rightDoorRef.current,
            { xPercent: 102, ease: "power2.inOut" },
            0
          )
          .fromTo(
            gridRef.current,
            { scale: 0.96, opacity: 0.35 },
            { scale: 1, opacity: 1, ease: "power2.out" },
            0.08
          );
      });

      return () => mm.revert();
    },
    { scope: wrapRef }
  );

  return (
    <section ref={wrapRef} className="bg-[#f2f2f2] py-16 md:py-[120px]">
      <div className="vektor-container">
        <SectionHeader
          icon={<Award className="w-4 h-4" />}
          caption="WHY CHOOSE US"
        />

        <h2 className="text-[30px] sm:text-[42px] md:text-[48px] leading-[1.16] tracking-[-0.02em] font-medium text-[#252424] text-center max-w-[540px] mx-auto mb-10 md:mb-14">
          The difference is how we work together
        </h2>

        {/* Bento Stage with True 50/50 Split Obsidian Arc Doors */}
        <div
          ref={stageRef}
          className="relative rounded-[14px] overflow-hidden"
        >
          {/* Split Doors (Desktop Scroll Reveal — single continuous widescreen artwork split down the center seam, zero mirroring) */}
          <div
            aria-hidden="true"
            className="hidden lg:flex absolute inset-0 z-20 pointer-events-none rounded-[14px] overflow-hidden"
          >
            <div
              ref={leftDoorRef}
              className="w-1/2 h-full relative overflow-hidden bg-[#0a0a0b] border-r border-white/15"
            >
              <div className="relative w-[200%] h-full">
                <Image
                  src="/images/project-4.jpg"
                  alt=""
                  fill
                  quality={90}
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30" />
              <span className="absolute bottom-6 left-7 font-mono text-[12px] uppercase tracking-[0.14em] text-white/75">
                CRAFTED WITH PRECISION
              </span>
            </div>

            <div
              ref={rightDoorRef}
              className="w-1/2 h-full relative overflow-hidden bg-[#0a0a0b]"
            >
              <div className="relative w-[200%] -ml-[100%] h-full">
                <Image
                  src="/images/project-4.jpg"
                  alt=""
                  fill
                  quality={90}
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30" />
              <span className="absolute bottom-6 right-7 font-mono text-[12px] uppercase tracking-[0.14em] text-white/75">
                @VEKTORSTUDIO
              </span>
            </div>
          </div>

          {/* 5-Card Bento Content Grid */}
          <div ref={gridRef} className="relative z-10">
            {/* Top Row: 3 Columns */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-2">
              {/* Card 1: Live Collaboration + 24/7 iPhone Chat Mockup */}
              <div className="bg-white border border-[#ececec] rounded-[12px] p-6 md:p-7 min-h-[370px] md:min-h-[425px] flex flex-col justify-between relative overflow-hidden">
                <div className="flex items-center justify-between relative z-10">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#46ca83] animate-pulse" />
                    <span className="font-mono text-[13px] uppercase text-[#252424]">
                      Live collaboration
                    </span>
                  </div>
                  <span className="font-mono text-[12px] text-[#717171]">
                    24/7 STUDIO
                  </span>
                </div>

                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-14 text-center text-[112px] font-bold tracking-[-0.06em] text-[#f2f2f2] select-none pointer-events-none"
                >
                  24/7
                </div>

                <div className="relative z-10 mx-auto mt-6 w-full max-w-[260px] rounded-t-[26px] border-[5px] border-b-0 border-[#18181b] bg-[#fafafa] px-3.5 pt-3 pb-4 shadow-xl">
                  <div className="w-16 h-3.5 rounded-full bg-[#18181b] mx-auto mb-4" />
                  <div className="flex flex-col gap-2.5 text-[12px] leading-[16px]">
                    <div className="self-start max-w-[82%] bg-[#ececec] text-[#252424] rounded-2xl rounded-bl-sm px-3 py-2">
                      Updated hero curtain easing + Meridian tokens pushed.
                    </div>
                    <div className="self-end max-w-[82%] bg-[#f84022] text-white rounded-2xl rounded-br-sm px-3 py-2">
                      Looks razor sharp! Ready for tomorrow&apos;s board preview.
                    </div>
                    <div className="self-start flex items-center gap-1.5 bg-[#ececec] rounded-full px-3 py-1.5 text-[11px] text-[#717171]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#46ca83]" />
                      Vektor team active
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: Distinctive Thinking */}
              <div className="rounded-[12px] p-4 min-h-[425px] flex bg-[linear-gradient(155deg,#f84022_0%,#ff7940_42%,#1c1917_100%)]">
                <div className="bg-white rounded-[8px] p-6 w-full flex flex-col justify-between relative overflow-hidden">
                  <div className="relative z-10">
                    <span className="inline-block font-mono text-[12px] uppercase text-[#f84022] mb-2">
                      DISTINCTIVE THINKING
                    </span>
                    <p className="text-[19px] leading-[26px] font-medium tracking-[-0.02em] text-[#252424]">
                      We challenge conventions to create ideas that feel fresh,
                      relevant, and memorable.
                    </p>
                  </div>

                  <div className="relative h-56 mt-4 -mb-6 -mx-4">
                    <Image
                      src="/images/bento-head.jpg"
                      alt="Sliced ceramic bust sculpture representing architectural thinking"
                      fill
                      quality={90}
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-contain object-bottom"
                    />
                  </div>
                </div>
              </div>

              {/* Card 3: Vertical Stack */}
              <div className="flex flex-col gap-2 min-h-[425px]">
                <div className="bg-white border border-[#ececec] rounded-[12px] p-6 relative overflow-hidden">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-[18px] font-medium tracking-[-0.02em] text-[#252424]">
                      Ideas Built Around You..
                    </h3>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 8 }).map((_, i) => (
                        <span
                          key={i}
                          className={`w-1.5 h-1.5 rounded-full ${
                            i < 5 ? "bg-[#f84022]" : "bg-[#252424]/20"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="relative overflow-hidden py-2">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent"
                    />
                    <div className="flex w-max animate-marquee-avatars gap-3">
                      {[...TEAM_AVATARS, ...TEAM_AVATARS].map((person, idx) => (
                        <div
                          key={`${person.name}-${idx}`}
                          className="w-14 h-14 rounded-full overflow-hidden border border-[#ececec] shrink-0"
                        >
                          <Image
                            src={person.src}
                            alt={person.name}
                            width={56}
                            height={56}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-[#ececec] rounded-[12px] p-6 flex-1 flex flex-col justify-between relative overflow-hidden">
                  <div className="flex items-start justify-between">
                    <div className="flex -space-x-2.5">
                      <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white">
                        <Image
                          src="/images/client-1.jpg"
                          alt="Elena Vance"
                          width={40}
                          height={40}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white">
                        <Image
                          src="/images/client-2.jpg"
                          alt="Marcus Thorne"
                          width={40}
                          height={40}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    </div>

                    <div className="relative w-28 h-24 -mt-2 -mr-2">
                      <Image
                        src="/images/bento-infinity.jpg"
                        alt="Translucent vermilion glass infinity sculpture"
                        fill
                        quality={90}
                        sizes="112px"
                        className="object-contain"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block font-mono text-[12px] uppercase text-[#f84022] mb-1.5">
                      ALWAYS-ON PARTNERSHIP
                    </span>
                    <p className="text-[15px] leading-[22px] text-[#717171]">
                      We stay close, communicate clearly, and support your brand
                      through every stage.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-1 lg:grid-cols-[0.55fr_1fr] gap-2 mt-2">
              <div className="bg-white border border-[#ececec] rounded-[12px] p-7 flex flex-col justify-between min-h-[176px]">
                <span className="font-mono text-[13px] uppercase text-[#252424]">
                  BUILT TO PERFORM
                </span>
                <p className="text-[16px] leading-[24px] text-[#717171] mt-4">
                  We create thoughtful digital experiences designed to drive
                  engagement, growth, and measurable results.
                </p>
              </div>

              <div className="bg-white border border-[#ececec] rounded-[12px] grid grid-cols-1 md:grid-cols-2 overflow-hidden min-h-[176px]">
                <div className="p-7 border-b md:border-b-0 md:border-r border-[#ececec] flex flex-col justify-between gap-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex -space-x-2">
                      {[
                        "/images/client-1.jpg",
                        "/images/client-2.jpg",
                        "/images/client-3.jpg",
                        "/images/founder.jpg",
                      ].map((src, i) => (
                        <div
                          key={i}
                          className="w-9 h-9 rounded-full overflow-hidden border-2 border-white"
                        >
                          <Image
                            src={src}
                            alt="Partner founder"
                            width={36}
                            height={36}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-0.5 text-[#f84022]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  </div>

                  <h3 className="text-[20px] leading-[26px] font-medium tracking-[-0.02em] text-[#252424]">
                    100+ Brands trust Vektor
                  </h3>
                </div>

                <div className="relative flex items-center overflow-hidden bg-[#f8fbf9] px-4 py-6 md:py-0">
                  <div className="flex w-max animate-marquee-trust items-center gap-10 text-[#1c6b43]/75">
                    {[0, 1, 2, 3, 4, 5, 0, 1, 2, 3, 4, 5].map(
                      (variant, i) => (
                        <PartnerLogoSvg
                          key={i}
                          variant={variant}
                          className="h-6 w-auto shrink-0"
                        />
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
