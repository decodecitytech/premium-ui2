"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Send, Check } from "lucide-react";
import { BRAND } from "@/data/studio";
import { VektorMark, VektorFooterWordmark } from "@/components/ui/VektorLogo";

const FOOTER_COLUMNS = [
  {
    title: "QUICK LINKS",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Projects", href: "/project" },
      { label: "Service", href: "/service" },
      { label: "Pricing", href: "/pricing" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "QUICK LINKS",
    links: [
      { label: "Careers", href: "/career" },
      { label: "Creative Tech", href: "/career/creative-technologist" },
      { label: "Meridian Case", href: "/projects/meridian" },
      { label: "Brand Strategy", href: "/services/brand-strategy" },
      { label: "Latest Essay", href: "/blogs/why-restraint-wins-in-digital-brand-architecture" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "QUICK LINKS",
    links: [
      { label: "Orbital Case", href: "/projects/orbital" },
      { label: "Kinetix Case", href: "/projects/kinetix" },
      { label: "Motion Design", href: "/services/motion-interaction" },
      { label: "Brand System", href: "/style-guide" },
      { label: "404 Page", href: "/missing-route" },
    ],
  },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#121212] text-white">
      <div className="vektor-container">
        {/* Container Border Box */}
        <div className="border-x border-white/12 pt-12 md:pt-20">
          {/* Top Split Grid */}
          <div className="border-y border-white/12 px-5 md:px-8 py-8 md:py-10 grid grid-cols-1 lg:grid-cols-[1fr_1.45fr] gap-10 lg:gap-24 xl:gap-48">
            {/* Left Brand & Newsletter */}
            <div className="flex flex-col justify-between gap-8 max-w-[400px]">
              <div className="flex flex-col gap-5">
                <Link href="/" className="inline-flex items-center gap-3 w-fit">
                  <VektorMark className="w-11 h-11" />
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-white/75">
                    {BRAND.handle}
                  </span>
                </Link>
                <p className="text-[18px] leading-[26px] text-white/70">
                  One decision away from your dream brand. Subscribe for studio
                  dispatches and strategic design notes.
                </p>
              </div>

              <form onSubmit={handleSubscribe} className="relative">
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder={
                    subscribed
                      ? "Subscribed — thank you!"
                      : "Enter your email address"
                  }
                  className="w-full h-14 bg-[#161616] border border-white/12 rounded-[8px] pl-4 pr-16 text-[15px] text-white placeholder:text-white/45 focus:outline-none focus:border-[#f84022] transition-colors"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="absolute right-1.5 top-1.5 bottom-1.5 w-11 rounded-[6px] bg-[#f84022] hover:bg-white text-white hover:text-[#f84022] flex items-center justify-center transition-colors duration-300 cursor-pointer"
                >
                  {subscribed ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </button>
              </form>
            </div>

            {/* Right 3-Column Links Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 lg:gap-10">
              {FOOTER_COLUMNS.map((col, idx) => (
                <div key={idx} className="flex flex-col gap-4">
                  <span className="font-mono text-[13px] leading-[18px] tracking-[-0.01em] uppercase text-white/70">
                    {col.title}
                  </span>
                  <ul className="flex flex-col gap-2.5">
                    {col.links.map((item) => (
                      <li key={item.href + item.label}>
                        <Link
                          href={item.href}
                          className="group inline-block text-[17px] leading-[24px] text-white hover:text-[#f84022] transition-colors"
                        >
                          <span className="roll-text-wrap">
                            <span className="roll-text-inner">{item.label}</span>
                            <span className="roll-text-clone" aria-hidden="true">
                              {item.label}
                            </span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Giant Charcoal Brand Wordmark Row */}
          <div className="px-4 md:px-6 pt-8 pb-4 border-b border-white/12 overflow-hidden">
            <VektorFooterWordmark className="w-full h-auto select-none" />
          </div>

          {/* Bottom Copyright Bar */}
          <div className="px-5 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-[13px] sm:text-[14px] text-center sm:text-left text-white/60">
            <p>
              {BRAND.year} {BRAND.name} Studio. All rights reserved. Crafted in
              Next.js &amp; GSAP.
            </p>
            <div className="flex items-center gap-4 font-mono text-[13px] uppercase">
              <Link
                href="/terms"
                className="hover:text-white transition-colors"
              >
                Terms &amp; Conditions
              </Link>
              <span className="text-white/25">|</span>
              <Link
                href="/privacy"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
