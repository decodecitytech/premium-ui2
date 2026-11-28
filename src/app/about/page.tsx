"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Award, Compass } from "lucide-react";
import { PartnersMarquee } from "@/components/home/PartnersMarquee";
import { AboutSection } from "@/components/home/AboutSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { CtaSection } from "@/components/home/CtaSection";
import { CoreValuesSection } from "@/components/shared/CoreValuesSection";
import { ProcessSection } from "@/components/shared/ProcessSection";
import { SectionHeader } from "@/components/ui/SectionHeader";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ABOUT_TICKER = ["ORIGIN", "VISION", "EVOLUTION", "IMPACT"];

const JOURNEY_ITEMS = [
  {
    year: "2022",
    title: "The Spark",
    desc: "Founded in New York by principals tired of hollow digital templates and bloated agency handoffs.",
    image: "/images/service-1.jpg",
  },
  {
    year: "2023",
    title: "First Flagships",
    desc: "Shipped institutional identities across fintech and early spatial compute startups.",
    image: "/images/project-1.jpg",
  },
  {
    year: "2024",
    title: "Zurich Studio",
    desc: "Expanded European craft studio uniting Swiss grid discipline with creative engineering.",
    image: "/images/project-2.jpg",
  },
  {
    year: "2025",
    title: "Motion Lab",
    desc: "Built our dedicated GSAP, WebGL, and Next.js engineering practice for category leaders.",
    image: "/images/service-2.jpg",
  },
  {
    year: "2026",
    title: "The Next Chapter",
    desc: "100+ partners served globally with ongoing strategic design & engineering retainers.",
    image: "/images/hero-tulip.jpg",
  },
];

const TEAM = [
  { name: "Julian Mercer", role: "Founder & Principal", image: "/images/founder.jpg" },
  { name: "Nadia Kowalski", role: "Head of Motion & Code", image: "/images/team-nadia.jpg" },
  { name: "Elena Vance", role: "Strategy Director", image: "/images/client-1.jpg" },
  { name: "Soren Lindqvist", role: "Design Director", image: "/images/team-soren.jpg" },
  { name: "Claire Lin", role: "Lead Product Designer", image: "/images/client-3.jpg" },
  { name: "Marcus Thorne", role: "Creative Technologist", image: "/images/client-2.jpg" },
];

const AWARDS = [
  { year: "2026", award: "Awwwards Site of the Day — Orbital Flagship" },
  { year: "2026", award: "FWA of the Day — Vektor Motion System" },
  { year: "2025", award: "Red Dot Communication Design — Meridian" },
  { year: "2025", award: "Type Directors Club Certificate — Kinetix" },
  { year: "2024", award: "Awwwards Studio of the Year Nominee" },
  { year: "2024", award: "D&AD Graphite Pencil — Digital Craft" },
];

const RECOGNITION_PROJECTS = [
  { project: "Meridian", client: "Meridian Financial Systems" },
  { project: "Kinetix", client: "Kinetix Protocol Inc." },
  { project: "Orbital", client: "Orbital Compute Labs" },
  { project: "Solstice", client: "Solstice Energy Corp" },
  { project: "Monolith", client: "Monolith AI Safety" },
  { project: "Vesper", client: "Vesper Acoustics Zurich" },
];

export default function AboutPage() {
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
      {/* Full-Bleed Dark About Hero */}
      <header
        ref={heroRef}
        className="relative h-[100svh] min-h-[680px] bg-[#0b0b0c] text-white overflow-hidden flex items-end"
      >
        <Image
          src="/images/service-1.jpg"
          alt="Vektor Studio architectural interior"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/85" />
        <div className="absolute inset-0 bg-dot-matrix-light opacity-25 pointer-events-none" />

        <div className="vektor-container relative z-10 pb-20 md:pb-28">
          <span className="block font-mono text-[13px] uppercase tracking-wider text-[#f84022] mb-5">
            ABOUT VEKTOR STUDIO
          </span>
          <h1 className="text-[36px] sm:text-[46px] md:text-[52px] leading-[1.12] tracking-[-0.03em] font-medium max-w-[840px]">
            We build bold brands, thoughtful experiences, and digital products
            that create lasting impact.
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
      <AboutSection />

      {/* Origin / Vision / Evolution / Impact Ticker */}
      <section className="bg-[#f2f2f2] py-14 md:py-20 overflow-hidden select-none">
        <div className="flex w-max animate-marquee-ticker items-center gap-10">
          {[...ABOUT_TICKER, ...ABOUT_TICKER, ...ABOUT_TICKER].map((word, idx) => (
            <div key={`${word}-${idx}`} className="flex items-center gap-10">
              <span className="text-[#f84022] font-light text-[28px]">+</span>
              <span className="text-[56px] sm:text-[78px] md:text-[100px] leading-none font-semibold tracking-[-0.06em] uppercase text-black">
                {word}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Our Journey Full-Bleed Floral Horizontal Marquee */}
      <section className="relative min-h-[90vh] bg-[#121212] text-white py-24 overflow-hidden flex flex-col justify-between">
        <Image
          src="/images/door-left.jpg"
          alt=""
          fill
          quality={90}
          sizes="100vw"
          className="object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/75" />

        <div className="vektor-container relative z-10 w-full">
          <SectionHeader
            icon={<Compass className="w-4 h-4" />}
            caption="OUR JOURNEY"
            dark
          />
          <h2 className="text-[34px] sm:text-[42px] md:text-[48px] leading-[1.16] tracking-[-0.02em] font-medium text-center max-w-[560px] mx-auto mt-6">
            From vision to momentum and beyond today
          </h2>
        </div>

        <div className="relative z-10 mt-10 md:mt-16 overflow-hidden">
          <div className="flex w-max animate-marquee-trust gap-3 px-4 md:px-6">
            {[...JOURNEY_ITEMS, ...JOURNEY_ITEMS].map((item, idx) => (
              <div
                key={`${item.year}-${idx}`}
                className="w-[82vw] max-w-[320px] sm:max-w-none sm:w-[540px] bg-white text-[#252424] rounded-[12px] p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-[1fr_200px] gap-4 sm:gap-5 shrink-0"
              >
                <div className="flex flex-col justify-between gap-4">
                  <span className="text-[32px] sm:text-[44px] leading-none font-medium tracking-[-0.03em] text-[#252424]">
                    {item.year}
                  </span>
                  <div className="border-t border-[#ececec] pt-3 sm:pt-4">
                    <h3 className="text-[19px] sm:text-[20px] font-medium mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-[14px] leading-[20px] text-[#717171]">
                      {item.desc}
                    </p>
                  </div>
                </div>
                <div className="relative h-40 sm:h-56 rounded-[8px] overflow-hidden bg-[#121212]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="200px"
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CoreValuesSection />
      <ProcessSection />
      <WhyChooseUsSection />

      {/* Team Section with 1.5x Top-Left Zoom Hover */}
      <section className="bg-[#f2f2f2] py-24 md:py-[120px]">
        <div className="vektor-container">
          <SectionHeader
            icon={<Award className="w-4 h-4" />}
            caption="OUR TEAM"
          />

          <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.5fr] gap-12 lg:gap-24 items-start">
            <h2 className="text-[34px] sm:text-[42px] md:text-[48px] leading-[1.16] tracking-[-0.02em] font-medium text-[#252424]">
              The people behind the work we create
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {TEAM.map((member) => (
                <div
                  key={member.name}
                  className="group bg-white border border-[#ececec] rounded-[12px] p-5 sm:p-6 min-h-[240px] sm:h-[320px] flex flex-col justify-between gap-6"
                >
                  <div className="flex items-start justify-between">
                    <div className="w-[88px] h-[88px] sm:w-[104px] sm:h-[104px] rounded-[8px] overflow-hidden border border-[#ececec] origin-top-left transition-transform duration-500 ease-out group-hover:scale-105 md:group-hover:scale-125 bg-[#252424]">
                      <Image
                        src={member.image}
                        alt={member.name}
                        width={160}
                        height={160}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>

                    <span className="w-8 h-8 rounded-[4px] border border-[#ececec] flex items-center justify-center font-mono text-[11px] text-[#252424] group-hover:bg-[#121212] group-hover:text-white transition-colors">
                      IN
                    </span>
                  </div>

                  <div>
                    <h3 className="text-[22px] font-medium tracking-[-0.02em] text-[#252424]">
                      {member.name}
                    </h3>
                    <p className="font-mono text-[12px] uppercase text-[#717171] mt-1">
                      {member.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Recognition Dual Tables */}
      <section className="bg-[#f2f2f2] pb-24 md:pb-[120px]">
        <div className="vektor-container">
          <SectionHeader
            icon={<Award className="w-4 h-4" />}
            caption="RECOGNITION"
          />

          <h2 className="text-[34px] sm:text-[42px] md:text-[48px] leading-[1.16] tracking-[-0.02em] font-medium text-[#252424] text-center max-w-[540px] mx-auto mb-14">
            Recognition for work that truly matters most
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.85fr] gap-10 lg:gap-16">
            <div className="bg-white border border-[#ececec] rounded-[12px] p-6 sm:p-8">
              <div className="grid grid-cols-[80px_1fr] pb-3 border-b border-[#ececec] font-mono text-[12px] uppercase text-[#717171]">
                <span>Year</span>
                <span>Award</span>
              </div>
              {AWARDS.map((row) => (
                <div
                  key={row.award}
                  className="grid grid-cols-[80px_1fr] py-4 border-b border-[#ececec] last:border-b-0 text-[15px]"
                >
                  <span className="font-mono text-[#f84022]">{row.year}</span>
                  <span className="text-[#252424] font-medium">{row.award}</span>
                </div>
              ))}
            </div>

            <div className="bg-white border border-[#ececec] rounded-[12px] p-6 sm:p-8">
              <div className="grid grid-cols-2 pb-3 border-b border-[#ececec] font-mono text-[12px] uppercase text-[#717171]">
                <span>Project</span>
                <span>Client</span>
              </div>
              {RECOGNITION_PROJECTS.map((row) => (
                <div
                  key={row.project}
                  className="grid grid-cols-2 py-4 border-b border-[#ececec] last:border-b-0 text-[15px]"
                >
                  <span className="text-[#252424] font-medium">
                    {row.project}
                  </span>
                  <span className="text-[#717171]">{row.client}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </main>
  );
}
