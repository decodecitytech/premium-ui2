import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { Briefcase } from "lucide-react";
import { CAREER_ROLES } from "@/data/studio";
import { CoreValuesSection } from "@/components/shared/CoreValuesSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { FaqSection } from "@/components/home/FaqSection";
import { CtaSection } from "@/components/home/CtaSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { RollingArrowLink } from "@/components/ui/SplitSlantedButton";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Vektor Studio across New York, Zurich, and remote teams shaping bold brands and interactive web experiences.",
};

const CULTURE_PHOTOS = [
  "/images/career-desk.jpg",
  "/images/studio-dual.jpg",
  "/images/service-1.jpg",
  "/images/project-1.jpg",
  "/images/service-3.jpg",
  "/images/client-1.jpg",
];

export default function CareerPage() {
  return (
    <main className="bg-[#f2f2f2]">
      {/* Career Hero + Staggered Photo Marquee */}
      <header className="pt-28 md:pt-44 pb-12 md:pb-16 overflow-hidden">
        <div className="vektor-container mb-10 md:mb-16">
          <h1 className="text-[32px] sm:text-[48px] md:text-[52px] leading-[1.14] md:leading-[1.12] tracking-[-0.03em] font-medium text-[#252424] text-center max-w-[520px] mx-auto">
            Bring your ideas build something remarkable
          </h1>
        </div>

        <div className="overflow-hidden py-4">
          <div className="flex w-max animate-marquee-trust gap-3 px-4 items-center">
            {[...CULTURE_PHOTOS, ...CULTURE_PHOTOS].map((src, idx) => (
              <div
                key={`${src}-${idx}`}
                className={idx % 2 === 0 ? "pb-16" : "pt-16"}
              >
                <div className="relative w-[240px] sm:w-[290px] h-[300px] sm:h-[320px] rounded-[12px] overflow-hidden border border-[#ececec] bg-[#161616]">
                  <Image
                    src={src}
                    alt="Vektor Studio culture and craft"
                    fill
                    sizes="290px"
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </header>

      <CoreValuesSection />

      {/* Open Roles Stack */}
      <section className="py-24 md:py-[120px]">
        <div className="vektor-container">
          <SectionHeader
            icon={<Briefcase className="w-4 h-4" />}
            caption="OPEN ROLES"
          />

          <h2 className="text-[34px] sm:text-[42px] md:text-[48px] leading-[1.16] tracking-[-0.02em] font-medium text-[#252424] text-center max-w-[540px] mx-auto mb-14">
            Join the team behind the results right now
          </h2>

          <div className="max-w-[740px] mx-auto flex flex-col gap-3">
            {CAREER_ROLES.map((role) => (
              <div
                key={role.slug}
                className="bg-white border border-[#ececec] rounded-[12px] p-6 sm:p-7 grid grid-cols-1 sm:grid-cols-[2.3fr_1fr] gap-6 items-center"
              >
                <div>
                  <h3 className="text-[22px] sm:text-[24px] leading-[30px] font-medium tracking-[-0.02em] text-[#252424] mb-2">
                    {role.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-[12px] uppercase text-[#717171]">
                    <span>{role.location}</span>
                    <span className="w-1 h-1 rounded-full bg-[#f84022]" />
                    <span>{role.type}</span>
                    <span className="w-1 h-1 rounded-full bg-[#f84022]" />
                    <span>{role.compensation}</span>
                  </div>
                </div>

                <div className="sm:justify-self-end">
                  <RollingArrowLink
                    href={`/career/${role.slug}`}
                    label="VIEW DETAILS"
                    theme="dark"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUsSection />
      <FaqSection />
      <CtaSection />
    </main>
  );
}
