import React from "react";
import type { Metadata } from "next";
import { BRAND } from "@/data/studio";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms of service and creative engagement guidelines for Vektor Studio.",
};

export default function TermsPage() {
  return (
    <main className="bg-[#f2f2f2]">
      <article className="pt-36 md:pt-44 pb-24">
        <div className="vektor-container">
          <div className="max-w-[780px] mx-auto bg-white border border-[#ececec] rounded-[12px] p-8 sm:p-12">
            <span className="font-mono text-[12px] uppercase text-[#f84022]">
              LEGAL DOCUMENTATION
            </span>
            <h1 className="text-[36px] sm:text-[44px] font-medium tracking-[-0.03em] text-[#252424] mt-3 mb-8">
              Terms &amp; Conditions
            </h1>
            <div className="flex flex-col gap-6 text-[16px] leading-[26px] text-[#717171]">
              <p>
                All intellectual property, brand marks, visual assets, and
                editorial copy displayed on {BRAND.name} Studio remain the
                property of {BRAND.name} Studio and its respective client
                partners.
              </p>
              <p>
                Monthly retainers and fixed-scope engagements are governed by
                signed Statements of Work specifying deliverables, sprint
                cadence, and intellectual property assignment upon final
                settlement.
              </p>
              <p>
                Questions regarding commercial licensing or engagement terms can
                be directed to{" "}
                <a
                  href={`mailto:${BRAND.email}`}
                  className="text-[#252424] underline hover:text-[#f84022]"
                >
                  {BRAND.email}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </article>
      <CtaSection />
    </main>
  );
}
