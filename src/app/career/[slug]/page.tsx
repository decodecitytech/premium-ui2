import React from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CAREER_ROLES } from "@/data/studio";
import {
  RollingArrowLink,
  SplitSlantedButton,
} from "@/components/ui/SplitSlantedButton";
import { CtaSection } from "@/components/home/CtaSection";

export async function generateStaticParams() {
  return CAREER_ROLES.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/career/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const role = CAREER_ROLES.find((r) => r.slug === slug);
  if (!role) return { title: "Role Not Found" };
  return {
    title: role.title,
    description: role.summary,
  };
}

export default async function CareerDetailPage({
  params,
}: PageProps<"/career/[slug]">) {
  const { slug } = await params;
  const role = CAREER_ROLES.find((r) => r.slug === slug);
  if (!role) notFound();

  const relatedRoles = CAREER_ROLES.filter((r) => r.slug !== slug).slice(0, 3);

  return (
    <main className="bg-[#f2f2f2]">
      <header className="pt-28 md:pt-44 pb-12 md:pb-14">
        <div className="vektor-container">
          <div className="text-center max-w-[700px] mx-auto mb-14">
            <div className="inline-flex items-center gap-2.5 font-mono text-[13px] uppercase text-[#717171] mb-4">
              <span>{role.location}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#f84022]" />
              <span>{role.type}</span>
            </div>

            <h1 className="text-[40px] sm:text-[48px] md:text-[52px] leading-[1.12] tracking-[-0.03em] font-medium text-[#252424] mb-5">
              {role.title}
            </h1>

            <p className="text-[18px] leading-[28px] text-[#717171]">
              {role.summary}
            </p>
          </div>

          <div className="relative h-[340px] sm:h-[460px] rounded-[12px] overflow-hidden border border-[#ececec] bg-[#161616]">
            <Image
              src="/images/career-desk.jpg"
              alt="Vektor Studio workspace"
              fill
              priority
              quality={90}
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>
      </header>

      <section className="py-12 md:py-20">
        <div className="vektor-container">
          <div className="max-w-[800px] mx-auto flex flex-col gap-12">
            <div>
              <h2 className="text-[28px] font-medium tracking-[-0.02em] text-[#252424] mb-4">
                About the Role
              </h2>
              <p className="text-[17px] leading-[27px] text-[#717171]">
                As a {role.title} at Vektor Studio ({role.department}), you
                will shape flagship creative output directly alongside founders
                and senior principals. Compensation package:{" "}
                <strong className="text-[#252424] font-medium">
                  {role.compensation}
                </strong>
                .
              </p>
            </div>

            <div>
              <h2 className="text-[28px] font-medium tracking-[-0.02em] text-[#252424] mb-4">
                What You Will Do
              </h2>
              <ul className="flex flex-col gap-3">
                {role.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[16px] leading-[25px] text-[#717171]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#f84022] mt-2.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[28px] font-medium tracking-[-0.02em] text-[#252424] mb-4">
                What We Are Looking For
              </h2>
              <ul className="flex flex-col gap-3">
                {role.requirements.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[16px] leading-[25px] text-[#717171]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#252424] mt-2.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4">
              <SplitSlantedButton
                href={`/contact?role=${role.slug}`}
                label="APPLY NOW"
                variant="dark"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-[#e2e2e2]">
        <div className="vektor-container">
          <h2 className="text-[32px] sm:text-[40px] font-medium tracking-[-0.02em] text-[#252424] text-center mb-12">
            Explore more opportunities
          </h2>
          <div className="max-w-[740px] mx-auto flex flex-col gap-3">
            {relatedRoles.map((item) => (
              <div
                key={item.slug}
                className="bg-white border border-[#ececec] rounded-[12px] p-6 grid grid-cols-1 sm:grid-cols-[2.2fr_1fr] gap-4 items-center"
              >
                <div>
                  <h3 className="text-[22px] font-medium text-[#252424] mb-1">
                    {item.title}
                  </h3>
                  <span className="font-mono text-[12px] uppercase text-[#717171]">
                    {item.location} · {item.type}
                  </span>
                </div>
                <div className="sm:justify-self-end">
                  <RollingArrowLink
                    href={`/career/${item.slug}`}
                    label="VIEW DETAILS"
                    theme="dark"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </main>
  );
}
