import React from "react";
import { Compass, Flame, Layers, Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

const VALUES = [
  {
    icon: Flame,
    title: "Think Boldly",
    body: "Safe decisions rarely build memorable categories. We challenge assumptions early to uncover unmistakable creative territories.",
    stickyTop: "lg:top-20",
  },
  {
    icon: Compass,
    title: "Create With Purpose",
    body: "Every typography scale, hairline border, and scroll trigger exists to clarify value and move buyers toward conviction.",
    stickyTop: "lg:top-24",
  },
  {
    icon: Sparkles,
    title: "Stay Curious",
    body: "From generative optics to Next.js architecture, our team treats emerging craft as raw material for better storytelling.",
    stickyTop: "lg:top-28",
  },
  {
    icon: Layers,
    title: "Make It Matter",
    body: "We measure success not in awards alone, but in category recall, pipeline velocity, and digital flagships built to endure.",
    stickyTop: "lg:top-32",
  },
];

export function CoreValuesSection() {
  return (
    <section className="bg-[#f2f2f2] py-24 md:py-[120px]">
      <div className="vektor-container">
        <SectionHeader
          icon={<Sparkles className="w-4 h-4" />}
          caption="CORE VALUES"
        />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.25fr] gap-12 lg:gap-28 items-start">
          <div className="lg:sticky lg:top-24">
            <h2 className="text-[34px] sm:text-[42px] md:text-[48px] leading-[1.16] tracking-[-0.02em] font-medium text-[#252424] max-w-[440px]">
              What we believe shapes what we create
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className={`lg:sticky ${val.stickyTop} bg-white border border-[#ececec] rounded-[12px] p-6 sm:p-8 shadow-sm`}
                >
                  <div className="flex items-center justify-between pb-5 border-b border-[#ececec]">
                    <span className="w-9 h-9 rounded-[6px] bg-[#f84022]/10 text-[#f84022] flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="font-mono text-[12px] text-[#717171]">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-[26px] sm:text-[28px] leading-[36px] font-medium tracking-[-0.02em] text-[#252424] mt-6 mb-2.5">
                    {val.title}
                  </h3>
                  <p className="text-[16px] leading-[24px] text-[#717171]">
                    {val.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
