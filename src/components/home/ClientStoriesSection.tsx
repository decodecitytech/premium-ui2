"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Quote } from "lucide-react";
import { CLIENT_STORIES } from "@/data/studio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PartnerLogoSvg } from "@/components/ui/VektorLogo";

export function ClientStoriesSection() {
  const [activeId, setActiveId] = useState(CLIENT_STORIES[0].id);

  return (
    <section className="bg-[#f2f2f2] py-24 md:py-[120px]">
      <div className="vektor-container">
        <SectionHeader
          icon={<Quote className="w-4 h-4" />}
          caption="CLIENT STORIES"
        />

        <h2 className="text-[34px] sm:text-[42px] md:text-[48px] leading-[1.16] tracking-[-0.02em] font-medium text-[#252424] text-center max-w-[520px] mx-auto mb-14">
          They said it better than we ever could
        </h2>

        <div className="flex flex-col lg:flex-row gap-2">
          {CLIENT_STORIES.map((story) => {
            const isActive = story.id === activeId;
            return (
              <article
                key={story.id}
                onMouseEnter={() => setActiveId(story.id)}
                onClick={() => setActiveId(story.id)}
                className={`group rounded-[12px] overflow-hidden border border-[#ececec] bg-white transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer flex flex-col lg:flex-row ${
                  isActive
                    ? "lg:flex-[2.5] lg:h-[434px]"
                    : "lg:flex-[0.75] lg:h-[434px]"
                }`}
              >
                <div
                  className={`relative shrink-0 overflow-hidden bg-[#252424] transition-all duration-700 ${
                    isActive
                      ? "h-[260px] lg:h-full lg:w-[300px]"
                      : "h-[220px] lg:h-full lg:w-full"
                  }`}
                >
                  <Image
                    src={story.image}
                    alt={story.name}
                    fill
                    quality={90}
                    sizes="(max-width: 1024px) 100vw, 320px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />

                  <div
                    className={`absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/80 via-black/35 to-transparent text-white transition-opacity duration-300 ${
                      isActive ? "lg:opacity-0" : "opacity-100"
                    }`}
                  >
                    <p className="text-[18px] font-medium leading-tight">
                      {story.name}
                    </p>
                    <p className="font-mono text-[11px] uppercase text-white/75 mt-1">
                      {story.role}
                    </p>
                  </div>
                </div>

                <div
                  className={`flex flex-col justify-between p-7 sm:p-9 overflow-hidden transition-all duration-500 ${
                    isActive
                      ? "opacity-100 flex-1"
                      : "max-h-0 p-0 lg:max-h-none lg:w-0 lg:p-0 opacity-0 pointer-events-none"
                  }`}
                >
                  <div className="min-w-[260px]">
                    <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#ececec]">
                      <div>
                        <h3 className="text-[20px] font-medium tracking-[-0.02em] text-[#252424]">
                          {story.name}
                        </h3>
                        <span className="font-mono text-[12px] uppercase text-[#717171]">
                          {story.role}
                        </span>
                      </div>
                      <PartnerLogoSvg
                        variant={story.logoVariant}
                        className="h-6 w-auto text-[#252424]"
                      />
                    </div>

                    <blockquote className="mt-6 text-[20px] sm:text-[24px] leading-[1.35] tracking-[-0.02em] font-medium text-[#252424]">
                      &ldquo;{story.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-6 mt-6 border-t border-[#ececec] min-w-[260px]">
                    {story.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="text-[24px] sm:text-[28px] leading-none font-medium tracking-[-0.02em] text-[#252424]">
                          {m.value}
                        </div>
                        <div className="mt-1.5 font-mono text-[10px] sm:text-[11px] uppercase text-[#717171]">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
