import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { PartnersMarquee } from "@/components/home/PartnersMarquee";
import { AboutSection } from "@/components/home/AboutSection";
import { TickerSection } from "@/components/home/TickerSection";
import { ProjectsSection } from "@/components/home/ProjectsSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { PricingSection } from "@/components/home/PricingSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { ClientStoriesSection } from "@/components/home/ClientStoriesSection";
import { FaqSection } from "@/components/home/FaqSection";
import { BlogSection } from "@/components/home/BlogSection";
import { CtaSection } from "@/components/home/CtaSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <PartnersMarquee />
      <AboutSection />
      <TickerSection />
      <ProjectsSection />
      <ServicesSection />
      <PricingSection />
      <WhyChooseUsSection />
      <ClientStoriesSection />
      <FaqSection />
      <BlogSection />
      <CtaSection />
    </main>
  );
}
