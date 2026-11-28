import React from "react";
import { TICKER_WORDS } from "@/data/studio";

export function TickerSection() {
  const repeated = [...TICKER_WORDS, ...TICKER_WORDS, ...TICKER_WORDS, ...TICKER_WORDS];

  return (
    <section
      aria-label="Creative ethos marquee"
      className="bg-[#f2f2f2] py-14 md:py-20 overflow-hidden select-none"
    >
      <div className="flex w-max animate-marquee-ticker items-center gap-8 md:gap-10">
        {repeated.map((word, idx) => (
          <div key={`${word}-${idx}`} className="flex items-center gap-8 md:gap-10">
            <span className="text-[#f84022] font-light text-[28px] leading-none">
              +
            </span>
            <span className="text-[56px] sm:text-[78px] md:text-[100px] leading-none font-semibold tracking-[-0.06em] uppercase text-black">
              {word}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
