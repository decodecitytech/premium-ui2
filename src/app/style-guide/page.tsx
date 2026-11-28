import React from "react";
import type { Metadata } from "next";
import { Palette } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  RollingArrowLink,
  SplitSlantedButton,
} from "@/components/ui/SplitSlantedButton";
import { VektorMark } from "@/components/ui/VektorLogo";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "Brand & Design System",
  description:
    "Vektor Studio design tokens, typography hierarchy, color palette, and kinetic UI primitives.",
};

const SWATCHES = [
  { name: "Light Canvas", hex: "#F2F2F2", token: "--gray-bg-color", darkText: true },
  { name: "Primary Dark", hex: "#121212", token: "--black-color-one", darkText: false },
  { name: "Vermilion Accent", hex: "#F84022", token: "--vermilion-red", darkText: false },
  { name: "Dark Surface", hex: "#161616", token: "--gray-black-bg-color", darkText: false },
  { name: "White Card", hex: "#FFFFFF", token: "--white-color", darkText: true },
  { name: "Live Emerald", hex: "#46CA83", token: "--live-green", darkText: true },
];

export default function StyleGuidePage() {
  return (
    <main className="bg-[#f2f2f2]">
      <header className="pt-36 md:pt-44 pb-16">
        <div className="vektor-container">
          <SectionHeader
            icon={<Palette className="w-4 h-4" />}
            caption="BRAND SYSTEM"
          />
          <h1 className="text-[40px] sm:text-[48px] md:text-[52px] leading-[1.12] tracking-[-0.03em] font-medium text-[#252424] max-w-[680px]">
            Vektor Studio Design Language &amp; Tokens
          </h1>
        </div>
      </header>

      <section className="pb-24">
        <div className="vektor-container flex flex-col gap-16">
          {/* Palette */}
          <div>
            <h2 className="font-mono text-[13px] uppercase text-[#717171] mb-5">
              COLOR PALETTE
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              {SWATCHES.map((s) => (
                <div
                  key={s.name}
                  className="bg-white border border-[#ececec] rounded-[12px] p-3 flex flex-col gap-3"
                >
                  <div
                    className="h-24 rounded-[8px] border border-black/5 flex items-end p-2.5"
                    style={{ backgroundColor: s.hex }}
                  >
                    <span
                      className={`font-mono text-[11px] ${
                        s.darkText ? "text-[#252424]" : "text-white"
                      }`}
                    >
                      {s.hex}
                    </span>
                  </div>
                  <div>
                    <p className="text-[14px] font-medium text-[#252424]">
                      {s.name}
                    </p>
                    <p className="font-mono text-[11px] text-[#717171]">
                      {s.token}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Typography */}
          <div className="bg-white border border-[#ececec] rounded-[12px] p-8 sm:p-10 flex flex-col gap-8">
            <h2 className="font-mono text-[13px] uppercase text-[#717171]">
              TYPOGRAPHY SCALE — URBANIST &amp; GEIST MONO
            </h2>
            <div className="border-t border-[#ececec] pt-6">
              <span className="font-mono text-[11px] text-[#f84022]">
                DISPLAY / 52PX
              </span>
              <p className="text-[44px] sm:text-[52px] leading-[1.12] tracking-[-0.03em] font-medium text-[#252424] mt-1">
                Let&apos;s make something impossible to ignore.
              </p>
            </div>
            <div className="border-t border-[#ececec] pt-6">
              <span className="font-mono text-[11px] text-[#f84022]">
                SECTION H2 / 48PX
              </span>
              <p className="text-[36px] sm:text-[48px] leading-[1.16] tracking-[-0.02em] font-medium text-[#252424] mt-1">
                Projects with real things to prove and more
              </p>
            </div>
            <div className="border-t border-[#ececec] pt-6">
              <span className="font-mono text-[11px] text-[#f84022]">
                TECHNICAL MONO / 14PX
              </span>
              <p className="font-mono text-[14px] uppercase tracking-[-0.01em] text-[#252424] mt-2">
                @VEKTORSTUDIO · BRAND STRATEGY · MOTION &amp; INTERACTION
              </p>
            </div>
          </div>

          {/* Interactive Primitives */}
          <div className="bg-white border border-[#ececec] rounded-[12px] p-8 sm:p-10 flex flex-wrap items-center gap-8">
            <VektorMark className="w-10 h-10" invertLight />
            <SplitSlantedButton
              href="/project"
              label="DARK SLANTED CTA"
              variant="dark"
            />
            <div className="bg-[#121212] p-4 rounded-[8px]">
              <SplitSlantedButton
                href="/contact"
                label="LIGHT SLANTED CTA"
                variant="light"
              />
            </div>
            <RollingArrowLink
              href="/service"
              label="ROLLING LINK"
              theme="green-dark"
            />
          </div>
        </div>
      </section>

      <CtaSection />
    </main>
  );
}
