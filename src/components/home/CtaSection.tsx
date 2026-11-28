"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CheckCircle2, Send } from "lucide-react";
import { BRAND } from "@/data/studio";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function CtaSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="relative bg-[#121212] text-white overflow-hidden">
      {/* Grayscale Alpine Mountain Backdrop + Smooth Top Mist Blend */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/cta-mountain.jpg"
          alt="Misty alpine ridge monochrome photography"
          fill
          quality={90}
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,#f2f2f2_0%,rgba(18,18,18,0.65)_22%,rgba(18,18,18,0.88)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-dot-grid-cta opacity-35"
        />
      </div>

      <div className="vektor-container relative z-10 pt-16 md:pt-28">
        <SectionHeader
          icon={<Send className="w-4 h-4" />}
          caption="GET STARTED NOW"
          dark
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 border-t border-white/12">
          {/* Left Narrative + Founder Glass Card */}
          <div className="py-10 lg:py-24 lg:pr-16 flex flex-col justify-between gap-10 lg:gap-12">
            <div>
              <h2 className="text-[34px] sm:text-[48px] md:text-[52px] leading-[1.08] tracking-[-0.03em] font-medium text-white max-w-[460px] mb-4 md:mb-5">
                Let&apos;s make something impossible to ignore.
              </h2>
              <p className="text-[16px] leading-[24px] text-white/75 max-w-[420px]">
                Let&apos;s build a distinctive brand experience, sharpen your
                digital flagship, and launch something unforgettable.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <div className="backdrop-blur-md bg-white/[0.04] border border-white/15 rounded-[8px] p-4 flex items-center gap-4 max-w-[340px]">
                <div className="relative w-16 h-16 rounded-[6px] overflow-hidden shrink-0 border border-white/15">
                  <Image
                    src={BRAND.founder.image}
                    alt={BRAND.founder.name}
                    fill
                    sizes="64px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <p className="text-[18px] font-medium text-white">
                    {BRAND.founder.name}
                  </p>
                  <p className="font-mono text-[12px] uppercase text-white/65 mt-0.5">
                    {BRAND.founder.role}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 font-mono text-[14px] text-white/85">
                <a
                  href={`mailto:${BRAND.email}`}
                  className="hover:text-[#f84022] transition-colors"
                >
                  {BRAND.email}
                </a>
                <span className="text-white/30">|</span>
                <a
                  href={`tel:${BRAND.phone.replace(/[^+\d]/g, "")}`}
                  className="hover:text-[#f84022] transition-colors"
                >
                  {BRAND.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Right Underline-Only Contact Form */}
          <div className="pt-4 pb-14 lg:py-24 lg:pl-16 lg:border-l border-white/15 flex items-center">
            {submitted ? (
              <div className="w-full rounded-[12px] border border-white/20 bg-white/[0.06] backdrop-blur-md p-8 sm:p-10">
                <CheckCircle2 className="w-9 h-9 text-[#46ca83] mb-4" />
                <h3 className="text-[26px] font-medium text-white mb-2">
                  Brief received — talk soon.
                </h3>
                <p className="text-white/75 text-[15px] leading-[22px] mb-6">
                  Thanks, {formData.name || "there"}. Julian and our studio
                  principals will review your note and reply within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: "", email: "", phone: "", message: "" });
                  }}
                  className="font-mono text-[13px] uppercase text-[#f84022] hover:text-white transition-colors cursor-pointer"
                >
                  SEND ANOTHER MESSAGE →
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="w-full flex flex-col gap-7"
              >
                <div>
                  <label
                    htmlFor="cta-name"
                    className="block font-mono text-[12px] uppercase text-white/60 mb-1"
                  >
                    Name *
                  </label>
                  <input
                    id="cta-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Alex Morgan"
                    className="w-full bg-transparent border-b border-white/40 py-3 text-[16px] text-white placeholder:text-white/30 focus:outline-none focus:border-[#f84022] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cta-email"
                    className="block font-mono text-[12px] uppercase text-white/60 mb-1"
                  >
                    Email *
                  </label>
                  <input
                    id="cta-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="alex@company.com"
                    className="w-full bg-transparent border-b border-white/40 py-3 text-[16px] text-white placeholder:text-white/30 focus:outline-none focus:border-[#f84022] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cta-phone"
                    className="block font-mono text-[12px] uppercase text-white/60 mb-1"
                  >
                    Phone *
                  </label>
                  <input
                    id="cta-phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="+1 (555) 012-3456"
                    className="w-full bg-transparent border-b border-white/40 py-3 text-[16px] text-white placeholder:text-white/30 focus:outline-none focus:border-[#f84022] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cta-message"
                    className="block font-mono text-[12px] uppercase text-white/60 mb-1"
                  >
                    Message *
                  </label>
                  <textarea
                    id="cta-message"
                    rows={3}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Tell us about your timeline, goals, and product..."
                    className="w-full bg-transparent border-b border-white/40 py-3 text-[16px] text-white placeholder:text-white/30 focus:outline-none focus:border-[#f84022] transition-colors resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="group w-full sm:w-auto inline-flex items-center justify-center px-12 py-5 bg-[#f84022] hover:bg-white text-[#0d1201] hover:text-[#f84022] rounded-[4px] font-mono text-[14px] font-medium uppercase tracking-[-0.01em] transition-colors duration-300 cursor-pointer"
                  >
                    <span className="roll-text-wrap">
                      <span className="roll-text-inner">LET&apos;S TALK</span>
                      <span className="roll-text-clone" aria-hidden="true">
                        LET&apos;S TALK
                      </span>
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
