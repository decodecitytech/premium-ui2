import React from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PROJECTS } from "@/data/studio";
import { PartnerLogoSvg } from "@/components/ui/VektorLogo";
import { RollingArrowLink } from "@/components/ui/SplitSlantedButton";
import { CtaSection } from "@/components/home/CtaSection";

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.name,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = PROJECTS[index];
  const related = PROJECTS.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <main className="bg-[#f2f2f2]">
      {/* Case Study Hero */}
      <header className="pt-28 md:pt-44 pb-12 md:pb-16">
        <div className="vektor-container">
          <div className="pb-6 border-b border-[#dedede]">
            <PartnerLogoSvg
              variant={index}
              className="h-8 w-auto text-[#252424]"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 pt-8 pb-12">
            <h1 className="text-[42px] sm:text-[52px] leading-[1.1] tracking-[-0.03em] font-medium text-[#252424]">
              {project.name}
            </h1>
            <span className="font-mono text-[13px] uppercase text-[#717171]">
              {project.date}
            </span>
          </div>

          <div className="flex flex-col lg:flex-row justify-between gap-10 pb-14">
            <span className="font-mono text-[13px] uppercase text-[#717171] shrink-0">
              PROJECT DETAILS:
            </span>

            <div className="w-full max-w-[680px]">
              <p className="text-[20px] leading-[28px] font-medium tracking-[-0.01em] text-[#252424] mb-10">
                {project.heroTitle}
              </p>

              <div className="divide-y divide-[#dedede] border-y border-[#dedede]">
                {[
                  { label: "CLIENT", val: project.client },
                  { label: "INDUSTRY", val: project.industry },
                  { label: "SERVICE", val: project.service },
                  { label: "TIMELINE", val: project.timeline },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="py-4 flex items-center justify-between gap-4"
                  >
                    <span className="font-mono text-[12px] uppercase text-[#717171]">
                      {row.label}
                    </span>
                    <span className="text-[15px] font-medium text-[#252424]">
                      {row.val}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Full-Width 12px-Rounded Hero Visual */}
          <div className="relative h-[380px] sm:h-[520px] md:h-[620px] rounded-[12px] overflow-hidden bg-[#141416] border border-[#ececec]">
            <Image
              src={project.image}
              alt={project.name}
              fill
              priority
              quality={90}
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>
      </header>

      {/* Editorial Body */}
      <section className="py-12 md:py-20">
        <div className="vektor-container">
          <p className="text-[28px] sm:text-[36px] leading-[1.24] tracking-[-0.02em] font-medium text-[#252424] max-w-[820px] mb-16">
            {project.summary}
          </p>

          {/* Metrics Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-16">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="bg-white border border-[#ececec] rounded-[12px] p-8"
              >
                <div className="text-[40px] sm:text-[48px] leading-none font-medium tracking-[-0.03em] text-[#252424]">
                  {m.value}
                </div>
                <div className="mt-3 font-mono text-[12px] uppercase text-[#717171]">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          {/* Right-Aligned Challenge & Deliverables */}
          <div className="lg:w-1/2 lg:ml-auto py-8 flex flex-col gap-10">
            <div>
              <h2 className="text-[28px] font-medium tracking-[-0.02em] text-[#252424] mb-3">
                The Challenge
              </h2>
              <p className="text-[16px] leading-[26px] text-[#717171]">
                {project.challenge}
              </p>
            </div>

            <div>
              <h2 className="text-[28px] font-medium tracking-[-0.02em] text-[#252424] mb-3">
                Our Approach
              </h2>
              <p className="text-[16px] leading-[26px] text-[#717171]">
                {project.solution}
              </p>
            </div>

            <div>
              <h3 className="font-mono text-[13px] uppercase text-[#f84022] mb-3">
                KEY DELIVERABLES
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.deliverables.map((d) => (
                  <li
                    key={d}
                    className="flex items-center gap-2.5 text-[15px] text-[#252424]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#f84022]" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 2-Column Supporting Showcase */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 my-12">
            {project.galleryImages.map((imgSrc, gIdx) => (
              <div
                key={imgSrc}
                className="relative h-[340px] rounded-[12px] overflow-hidden bg-[#161616] border border-[#ececec]"
              >
                <Image
                  src={imgSrc}
                  alt={`${project.name} showcase detail ${gIdx + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          {/* Left-Aligned Outcome */}
          <div className="lg:w-1/2 py-8">
            <h2 className="text-[28px] font-medium tracking-[-0.02em] text-[#252424] mb-3">
              The Outcome
            </h2>
            <p className="text-[16px] leading-[26px] text-[#717171]">
              {project.outcome}
            </p>
          </div>
        </div>
      </section>

      {/* Related Dark Case Cards */}
      <section className="bg-[#121212] text-white py-24">
        <div className="vektor-container">
          <h2 className="text-[32px] sm:text-[42px] font-medium tracking-[-0.02em] mb-12">
            Explore more projects
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {related.map((item) => (
              <div
                key={item.slug}
                className="bg-[#161616] border border-white/[0.08] rounded-[12px] p-8 flex flex-col justify-between gap-8"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-dashed border-white/12">
                    <span className="text-[22px] font-medium">{item.name}</span>
                    <span className="font-mono text-[12px] text-white/60">
                      {item.date}
                    </span>
                  </div>
                  <p className="mt-4 text-[15px] text-white/70">
                    {item.summary}
                  </p>
                </div>

                <RollingArrowLink
                  href={`/projects/${item.slug}`}
                  label="VIEW DETAILS"
                  theme="light"
                  className="w-fit min-w-[180px]"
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
