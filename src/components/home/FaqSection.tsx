"use client";

import React, { useState } from "react";
import { Plus, Zap } from "lucide-react";
import { FAQS } from "@/data/studio";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  return (
    <section className="bg-[#f2f2f2] py-24 md:py-[140px]">
      <div className="vektor-container">
        <SectionHeader
          icon={<Zap className="w-4 h-4" />}
          caption="QUICK ANSWERS"
        />

        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1fr] gap-12 lg:gap-20 items-start">
          <div className="lg:sticky lg:top-28">
            <h2 className="text-[34px] sm:text-[42px] md:text-[48px] leading-[1.16] tracking-[-0.02em] font-medium text-[#252424] max-w-[420px]">
              Before we get started here&apos;s what matters
            </h2>
          </div>

          <div className="flex flex-col gap-6">
            {FAQS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="border-b border-[#dedede] pb-6"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full flex items-center justify-between gap-6 text-left cursor-pointer group"
                  >
                    <span className="text-[20px] sm:text-[22px] leading-[1.32] font-medium tracking-[-0.02em] text-[#252424] group-hover:text-[#f84022] transition-colors">
                      {item.question}
                    </span>
                    <span
                      className={`w-9 h-9 rounded-full border border-[#dedede] flex items-center justify-center shrink-0 text-[#252424] transition-all duration-300 ${
                        isOpen
                          ? "bg-[#121212] text-white border-[#121212] rotate-45"
                          : "bg-white group-hover:border-[#f84022]"
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100 mt-4"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-[16px] leading-[24px] text-[#717171] max-w-[600px]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
