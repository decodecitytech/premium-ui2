import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Layers } from "lucide-react";
import { SERVICES } from "@/data/studio";
import { RollingArrowLink } from "@/components/ui/SplitSlantedButton";
import { CtaSection } from "@/components/home/CtaSection";

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.shortDesc,
  };
}

export default async function ServiceDetailPage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const otherServices = SERVICES.filter((s) => s.slug !== slug);

  return (
    <main className="bg-[#f2f2f2]">
      {/* Centered Service Hero */}
      <header className="pt-28 md:pt-44 pb-12 md:pb-16">
        <div className="vektor-container">
          <div className="text-center max-w-[680px] mx-auto mb-14">
            <span className="inline-block font-mono text-[13px] uppercase text-[#f84022] mb-4">
              {service.number} SERVICE DISCIPLINE
            </span>
            <h1 className="text-[40px] sm:text-[48px] md:text-[52px] leading-[1.12] tracking-[-0.03em] font-medium text-[#252424] mb-5">
              {service.title}
            </h1>
            <p className="text-[18px] leading-[28px] text-[#717171]">
              {service.shortDesc}
            </p>
          </div>

          <div className="relative h-[360px] sm:h-[480px] md:h-[560px] rounded-[12px] overflow-hidden border border-[#ececec] bg-[#161616]">
            <Image
              src={service.image}
              alt={service.title}
              fill
              priority
              quality={90}
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>
      </header>

      {/* Centered 800px Narrative + 2x2 Step Grid */}
      <section className="py-12 md:py-20">
        <div className="vektor-container">
          <div className="max-w-[820px] mx-auto">
            <h2 className="text-[30px] sm:text-[36px] font-medium tracking-[-0.02em] text-[#252424] mb-5">
              Overview
            </h2>
            <p className="text-[18px] leading-[28px] text-[#717171] mb-14">
              {service.overview}
            </p>

            {/* Capability Steps Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
              {service.processSteps.map((step) => (
                <div
                  key={step.step}
                  className="bg-white border border-[#ececec] rounded-[12px] p-7"
                >
                  <span className="font-mono text-[13px] text-[#f84022]">
                    PHASE {step.step}
                  </span>
                  <h3 className="text-[24px] font-medium tracking-[-0.02em] text-[#252424] mt-3 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-[15px] leading-[23px] text-[#717171]">
                    {step.detail}
                  </p>
                </div>
              ))}
              <div className="bg-[#121212] text-white rounded-[12px] p-7 flex flex-col justify-between">
                <span className="font-mono text-[13px] text-[#f84022]">
                  READY TO BEGIN
                </span>
                <div>
                  <h3 className="text-[24px] font-medium tracking-[-0.02em] mb-4">
                    Scope this capability
                  </h3>
                  <Link
                    href={`/contact?service=${service.slug}`}
                    className="inline-flex px-5 py-2.5 rounded-[4px] bg-[#f84022] text-[#0d1201] font-mono text-[12px] uppercase font-medium hover:bg-white transition-colors"
                  >
                    BOOK DISCOVERY →
                  </Link>
                </div>
              </div>
            </div>

            {/* Deliverables */}
            <div className="bg-white border border-[#ececec] rounded-[12px] p-8 sm:p-10">
              <h3 className="text-[24px] font-medium tracking-[-0.02em] text-[#252424] mb-5">
                What You&apos;ll Get
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-[15px] text-[#252424]"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#46ca83] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Explore More Services 3-Col Grid */}
      <section className="py-20 md:py-28 border-t border-[#e2e2e2]">
        <div className="vektor-container">
          <h2 className="text-[34px] sm:text-[42px] font-medium tracking-[-0.02em] text-[#252424] text-center mb-12">
            Explore more services
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            {otherServices.map((item) => (
              <div
                key={item.slug}
                className="bg-white border border-[#ececec] rounded-[12px] p-8 flex flex-col justify-between gap-8"
              >
                <div>
                  <div className="flex items-center justify-between pb-6 mb-10 border-b border-[#ececec]">
                    <span className="w-9 h-9 rounded-[6px] bg-[#f84022]/10 text-[#f84022] flex items-center justify-center">
                      <Layers className="w-4 h-4" />
                    </span>
                    <span className="font-mono text-[13px] text-[#717171]">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="text-[24px] font-medium tracking-[-0.02em] text-[#252424] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-[22px] text-[#717171] mb-6">
                    {item.shortDesc}
                  </p>

                  <ul className="flex flex-col gap-2">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="flex items-center gap-2 font-mono text-[11px] uppercase text-[#252424]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#252424]" />
                        <span>{tag}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <RollingArrowLink
                  href={`/services/${item.slug}`}
                  label="VIEW DETAILS"
                  theme="green-dark"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </main>
  );
}
