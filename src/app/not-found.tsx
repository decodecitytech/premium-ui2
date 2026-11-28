import React from "react";
import { SplitSlantedButton } from "@/components/ui/SplitSlantedButton";

export default function NotFoundPage() {
  return (
    <main className="min-h-[82vh] bg-[#f2f2f2] flex items-center justify-center pt-28 pb-20">
      <div className="vektor-container text-center flex flex-col items-center">
        <span className="font-mono text-[13px] uppercase text-[#f84022] mb-4">
          ERROR 404
        </span>
        <h1 className="text-[64px] sm:text-[96px] leading-none font-semibold tracking-[-0.05em] text-[#252424] mb-5">
          Page not found
        </h1>
        <p className="text-[17px] leading-[26px] text-[#717171] max-w-[440px] mb-10">
          The page you&apos;re looking for has moved or doesn&apos;t exist.
          Return to the studio homepage to explore our latest work.
        </p>
        <SplitSlantedButton href="/" label="BACK TO HOME" variant="dark" />
      </div>
    </main>
  );
}
