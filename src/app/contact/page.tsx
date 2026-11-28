"use client";

import React, { Suspense, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { BRAND } from "@/data/studio";
import { FaqSection } from "@/components/home/FaqSection";
import { CtaSection } from "@/components/home/CtaSection";

function ContactFormInner() {
  const searchParams = useSearchParams();
  const plan = searchParams.get("plan");
  const intent = searchParams.get("intent");

  const defaultMessage = plan
    ? `Interested in the ${plan === "full-scale" ? "Full Scale ($7,600/mo)" : "Momentum ($3,600/mo)"} studio retainer.`
    : intent === "audit"
      ? "We would like to request a free brand & website audit."
      : "";

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: defaultMessage,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white border border-[#ececec] rounded-[12px] p-8 sm:p-12">
        <CheckCircle2 className="w-10 h-10 text-[#46ca83] mb-4" />
        <h2 className="text-[28px] font-medium tracking-[-0.02em] text-[#252424] mb-3">
          Inquiry received — we&apos;ll reply shortly.
        </h2>
        <p className="text-[16px] leading-[24px] text-[#717171] mb-6">
          Thank you, {form.firstName || "friend"}. A studio principal will reach
          out to {form.email || "your inbox"} within one business day.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setForm({
              firstName: "",
              lastName: "",
              email: "",
              phone: "",
              message: "",
            });
          }}
          className="font-mono text-[13px] uppercase text-[#f84022] hover:text-[#252424] transition-colors cursor-pointer"
        >
          SUBMIT ANOTHER INQUIRY →
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-7">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="contact-first"
            className="block font-mono text-[12px] uppercase text-[#717171] mb-1"
          >
            First Name <span className="text-[#f84022]">*</span>
          </label>
          <input
            id="contact-first"
            type="text"
            required
            value={form.firstName}
            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
            placeholder="Alex"
            className="w-full bg-transparent border-b border-[#d6d6d6] py-3 text-[16px] text-[#252424] placeholder:text-[#979797] focus:outline-none focus:border-[#f84022] transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="contact-last"
            className="block font-mono text-[12px] uppercase text-[#717171] mb-1"
          >
            Last Name <span className="text-[#f84022]">*</span>
          </label>
          <input
            id="contact-last"
            type="text"
            required
            value={form.lastName}
            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
            placeholder="Morgan"
            className="w-full bg-transparent border-b border-[#d6d6d6] py-3 text-[16px] text-[#252424] placeholder:text-[#979797] focus:outline-none focus:border-[#f84022] transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="contact-email"
            className="block font-mono text-[12px] uppercase text-[#717171] mb-1"
          >
            Email Address <span className="text-[#f84022]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="alex@company.com"
            className="w-full bg-transparent border-b border-[#d6d6d6] py-3 text-[16px] text-[#252424] placeholder:text-[#979797] focus:outline-none focus:border-[#f84022] transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block font-mono text-[12px] uppercase text-[#717171] mb-1"
          >
            Phone Number <span className="text-[#f84022]">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+1 (212) 555-0148"
            className="w-full bg-transparent border-b border-[#d6d6d6] py-3 text-[16px] text-[#252424] placeholder:text-[#979797] focus:outline-none focus:border-[#f84022] transition-colors"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-msg"
          className="block font-mono text-[12px] uppercase text-[#717171] mb-1"
        >
          Message <span className="text-[#f84022]">*</span>
        </label>
        <textarea
          id="contact-msg"
          rows={3}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us about your project scope, target launch window, and goals..."
          className="w-full bg-transparent border-b border-[#d6d6d6] py-3 text-[16px] text-[#252424] placeholder:text-[#979797] focus:outline-none focus:border-[#f84022] transition-colors resize-none"
        />
      </div>

      <button
        type="submit"
        className="group w-full h-14 bg-[#f84022] hover:bg-[#121212] text-[#0d1201] hover:text-white rounded-[4px] font-mono text-[14px] font-medium uppercase tracking-[-0.01em] transition-colors duration-300 cursor-pointer"
      >
        <span className="roll-text-wrap">
          <span className="roll-text-inner">SUBMIT NOW</span>
          <span className="roll-text-clone" aria-hidden="true">
            SUBMIT NOW
          </span>
        </span>
      </button>
    </form>
  );
}

export default function ContactPage() {
  return (
    <main className="bg-[#f2f2f2]">
      <section className="pt-28 md:pt-44 pb-16 md:pb-20">
        <div className="vektor-container">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.25fr] gap-8 lg:gap-20 items-stretch mb-14 md:mb-24">
            {/* Left Tall Portrait */}
            <div className="relative min-h-[260px] sm:min-h-[380px] lg:min-h-[600px] rounded-[12px] overflow-hidden border border-[#ececec] bg-[#141416]">
              <Image
                src="/images/service-1.jpg"
                alt="Vektor Studio architectural glass space"
                fill
                priority
                quality={90}
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>

            {/* Right Form */}
            <div className="py-4 lg:py-8 flex flex-col justify-center">
              <span className="font-mono text-[13px] uppercase text-[#f84022] mb-4">
                START A CONVERSATION
              </span>
              <h1 className="text-[40px] sm:text-[48px] md:text-[52px] leading-[1.1] tracking-[-0.03em] font-medium text-[#252424] max-w-[420px] mb-4">
                Let&apos;s create what comes next
              </h1>
              <p className="text-[17px] leading-[26px] text-[#717171] max-w-[480px] mb-10">
                Share what you&apos;re building and where your brand wants to
                go next. We respond within one business day.
              </p>

              <Suspense
                fallback={
                  <div className="h-[360px] rounded-[8px] bg-white/50 animate-pulse" />
                }
              >
                <ContactFormInner />
              </Suspense>
            </div>
          </div>

          {/* Bottom 3 Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            <div className="bg-white border border-[#ececec] rounded-[8px] p-9 text-center flex flex-col items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-[#f84022]/10 text-[#f84022] flex items-center justify-center mb-2">
                <Phone className="w-4 h-4" />
              </span>
              <span className="font-mono text-[12px] uppercase text-[#717171]">
                General Inquiry
              </span>
              <a
                href={`tel:${BRAND.phone.replace(/[^+\d]/g, "")}`}
                className="text-[20px] font-medium text-[#252424] hover:text-[#f84022] transition-colors"
              >
                {BRAND.phone}
              </a>
            </div>

            <div className="bg-white border border-[#ececec] rounded-[8px] p-9 text-center flex flex-col items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-[#f84022]/10 text-[#f84022] flex items-center justify-center mb-2">
                <Mail className="w-4 h-4" />
              </span>
              <span className="font-mono text-[12px] uppercase text-[#717171]">
                Email Address
              </span>
              <a
                href={`mailto:${BRAND.email}`}
                className="text-[20px] font-medium text-[#252424] hover:text-[#f84022] transition-colors"
              >
                {BRAND.email}
              </a>
            </div>

            <div className="bg-white border border-[#ececec] rounded-[8px] p-9 text-center flex flex-col items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-[#f84022]/10 text-[#f84022] flex items-center justify-center mb-2">
                <MapPin className="w-4 h-4" />
              </span>
              <span className="font-mono text-[12px] uppercase text-[#717171]">
                Office Address
              </span>
              <p className="text-[16px] leading-[23px] font-medium text-[#252424]">
                {BRAND.address}
              </p>
            </div>
          </div>
        </div>
      </section>

      <FaqSection />
      <CtaSection />
    </main>
  );
}
