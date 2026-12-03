"use client";

import React, { useState } from "react";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import {
  PageEntranceCurtain,
  ScrollProgressBar,
  ScrollVelocityMarquee,
  SvgPowerTraceDivider,
} from "@/components/animations/MotionPrimitives";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { OverviewSection } from "@/components/sections/OverviewSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { PowerGridVisualizer } from "@/components/sections/PowerGridVisualizer";
import { TamsSection } from "@/components/sections/TamsSection";
import { WhyTripleMSection } from "@/components/sections/WhyTripleMSection";
import { ContactSection } from "@/components/sections/ContactSection";

export function TripleMPageClient({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  const [selectedService, setSelectedService] = useState<string | undefined>(
    undefined
  );

  return (
    <div className="min-h-screen flex flex-col">
      <PageEntranceCurtain />
      <ScrollProgressBar />
      <Navbar dict={dict.nav} locale={locale} />
      <main className="flex-1">
        <HeroSection dict={dict.hero} />
        <ScrollVelocityMarquee
          items={
            locale === "ar"
              ? [
                  "محطات الجهد المتوسط والمنخفض",
                  "صيانة واختبارات المحولات",
                  "تصنيع اللوحات الكهربائية",
                  "تحليل الغازات الذائبة DGA",
                  "منظومة TAMS التنبؤية",
                  "معايير IEEE و IEC الدولية",
                ]
              : [
                  "MV / LV SUBSTATIONS",
                  "POWER TRANSFORMER DIAGNOSTICS",
                  "IEC 61439 SWITCHGEAR",
                  "DGA OIL LABORATORY",
                  "TAMS ASSET INTELLIGENCE",
                  "IEEE & IEC STANDARDS",
                ]
          }
        />
        <OverviewSection dict={dict.overview} />
        <ServicesSection
          dict={dict.services}
          onSelectService={(title) => setSelectedService(title)}
        />
        <ProjectsSection dict={dict.projects} />
        <PowerGridVisualizer
          dict={dict.visualizer}
          onSelectService={(title) => setSelectedService(title)}
        />
        <SvgPowerTraceDivider />
        <TamsSection
          dict={dict.tams}
          onRequestDemo={() =>
            setSelectedService(
              locale === "ar"
                ? "عرض توضيحي لمنصة TAMS"
                : "TAMS Platform Demo"
            )
          }
        />
        <WhyTripleMSection
          dict={dict.why}
          industries={dict.industries}
        />
        <ContactSection
          dict={dict.contact}
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>
      <Footer dict={dict} />
    </div>
  );
}
