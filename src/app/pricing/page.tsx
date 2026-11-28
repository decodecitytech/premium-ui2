import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Check, Maximize2, Rocket } from "lucide-react";
import { PRICING_TIERS } from "@/data/studio";
import { PartnersMarquee } from "@/components/home/PartnersMarquee";
import { ClientStoriesSection } from "@/components/home/ClientStoriesSection";
import { FaqSection } from "@/components/home/FaqSection";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent monthly studio retainers for brand strategy, design, motion, and Next.js engineering.",
};

export default function PricingPage() {
  return (
    <main className="bg-[#f2f2f2]">
      <section className="pt-28 md:pt-44 pb-12">
        <div className="vektor-container">
          <h1 className="text-[32px] sm:text-[48px] md:text-[52px] leading-[1.14] md:leading-[1.12] tracking-[-0.03em] font-medium text-[#252424] text-center max-w-[520px] mx-auto mb-10 md:mb-16">
            Good work starts with the right investment.
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.id}
                className="bg-white border border-[#ececec] rounded-[12px] p-7 sm:p-10 flex flex-col justify-between"
              >
                <div className="grid grid-cols-1 md:grid-cols-[1.15fr_1fr] gap-8 md:gap-12 mb-10">
                  <div className="flex flex-col justify-between gap-8">
                    <div>
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-[6px] bg-[#f84022]/10 text-[#f84022] mb-5">
                        {tier.featured ? (
                          <Maximize2 className="w-4 h-4" />
                        ) : (
                          <Rocket className="w-4 h-4" />
                        )}
                      </span>
                      <h2 className="text-[24px] leading-[32px] tracking-[-0.02em] font-medium text-[#252424] mb-2">
                        {tier.name}
                      </h2>
                      <p className="text-[15px] leading-[22px] text-[#717171]">
                        {tier.description}
                      </p>
                    </div>

                    <div>
                      <div className="text-[44px] sm:text-[52px] leading-[48px] font-medium tracking-[-0.03em] text-[#252424]">
                        {tier.price}
                      </div>
                      <span className="inline-block mt-2 font-mono text-[13px] text-[#717171]">
                        {tier.cadence}
                      </span>
                    </div>
                  </div>

                  <ul className="flex flex-col justify-center gap-3.5 md:border-l md:border-[#ececec] md:pl-8">
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-3 text-[15px] leading-[22px] text-[#252424]"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#46ca83]/15 text-[#178a4e] flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/contact?plan=${tier.id}`}
                  className={`group w-full h-14 rounded-[4px] font-mono text-[14px] uppercase tracking-[-0.01em] flex items-center justify-center transition-colors duration-300 ${
                    tier.featured
                      ? "bg-[#f84022] text-[#0d1201] hover:bg-[#121212] hover:text-white"
                      : "bg-[#121212] text-white hover:bg-[#f84022]"
                  }`}
                >
                  <span className="roll-text-wrap">
                    <span className="roll-text-inner">GET IN TOUCH</span>
                    <span className="roll-text-clone" aria-hidden="true">
                      GET IN TOUCH
                    </span>
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PartnersMarquee />
      <ClientStoriesSection />
      <FaqSection />
      <CtaSection />
    </main>
  );
}
