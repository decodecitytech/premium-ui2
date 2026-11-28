import React from "react";
import type { Metadata } from "next";
import { BRAND } from "@/data/studio";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Vektor Studio collects, handles, and protects visitor and client information.",
};

export default function PrivacyPage() {
  return (
    <main className="bg-[#f2f2f2]">
      <article className="pt-36 md:pt-44 pb-24">
        <div className="vektor-container">
          <div className="max-w-[780px] mx-auto bg-white border border-[#ececec] rounded-[12px] p-8 sm:p-12">
            <span className="font-mono text-[12px] uppercase text-[#f84022]">
              LEGAL DOCUMENTATION
            </span>
            <h1 className="text-[36px] sm:text-[44px] font-medium tracking-[-0.03em] text-[#252424] mt-3 mb-8">
              Privacy Policy
            </h1>
            <div className="flex flex-col gap-6 text-[16px] leading-[26px] text-[#717171]">
              <p>
                {BRAND.name} Studio respects your privacy. We collect only the
                contact information you voluntarily submit through inquiry forms
                or newsletter subscriptions.
              </p>
              <p>
                Submitted briefs, email addresses, and project notes are used
                solely to evaluate partnerships and respond to your requests. We
                never sell or rent contact details to third parties.
              </p>
              <p>
                To update or remove your records at any time, write to{" "}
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
