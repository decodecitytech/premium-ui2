"use client";

import React from "react";
import { Handshake } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PartnerLogoSvg } from "@/components/ui/VektorLogo";

const PARTNER_VARIANTS = [0, 1, 2, 3, 4, 5];

export function PartnersMarquee() {
  return (
    <section className="bg-[#f2f2f2] pt-14 pb-16 md:pt-20 md:pb-[120px]">
      <div className="vektor-container">
        <SectionHeader
          icon={<Handshake className="w-4 h-4" />}
          caption="OUR PARTNERS"
        />

        <div className="relative overflow-hidden flex flex-col gap-2">
          {/* Left & Right Gradient Fade Masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 md:w-52 bg-gradient-to-r from-[#f2f2f2] via-[#f2f2f2]/85 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 md:w-52 bg-gradient-to-l from-[#f2f2f2] via-[#f2f2f2]/85 to-transparent"
          />

          {/* Top Row: Leftward Loop */}
          <div className="flex w-max animate-marquee-left-20 gap-2">
            {[...PARTNER_VARIANTS, ...PARTNER_VARIANTS, ...PARTNER_VARIANTS, ...PARTNER_VARIANTS].map(
              (variant, idx) => (
                <div
                  key={`top-${idx}`}
                  className="w-[164px] md:w-[240px] h-[96px] md:h-[140px] shrink-0 bg-white border border-[#ececec] rounded-[12px] flex items-center justify-center px-5 md:px-8 text-[#252424] hover:border-[#f84022]/40 transition-colors"
                >
                  <PartnerLogoSvg variant={variant} className="h-6 md:h-7 w-auto" />
                </div>
              )
            )}
          </div>

          {/* Bottom Row: Rightward Loop */}
          <div className="flex w-max animate-marquee-right-20 gap-2">
            {[...PARTNER_VARIANTS, ...PARTNER_VARIANTS, ...PARTNER_VARIANTS, ...PARTNER_VARIANTS]
              .reverse()
              .map((variant, idx) => (
                <div
                  key={`bottom-${idx}`}
                  className="w-[164px] md:w-[240px] h-[96px] md:h-[140px] shrink-0 bg-white border border-[#ececec] rounded-[12px] flex items-center justify-center px-5 md:px-8 text-[#252424] hover:border-[#f84022]/40 transition-colors"
                >
                  <PartnerLogoSvg variant={variant} className="h-6 md:h-7 w-auto" />
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
