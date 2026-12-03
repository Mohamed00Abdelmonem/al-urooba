"use client";

import React from "react";
import type { Dictionary } from "@/i18n";
import {
  RevealSection,
  StaggerGroup,
  StaggerItem,
  SpotlightCard,
  BackgroundAmbientGlow,
} from "@/components/animations/MotionPrimitives";

export function WhyTripleMSection({
  dict,
  industries,
}: {
  dict: Dictionary["why"];
  industries: Dictionary["industries"];
}) {
  return (
    <section className="relative bg-[#155B9E] text-white py-10 lg:py-16 border-b border-white/15 overflow-hidden">
      <BackgroundAmbientGlow />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header Strip */}
        <div className="flex items-center justify-between pb-4 mb-6 lg:mb-8 border-b border-white/20">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#E5A91A]" />
            <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-white">
              {dict.sectionIndex} / {dict.eyebrow}
            </span>
          </div>
          <span className="text-[10px] font-mono text-[#E5A91A] uppercase tracking-widest bg-[#133B63]/60 border border-white/15 px-3 py-1 rounded-md font-bold">
            {dict.sectionTag}
          </span>
        </div>

        <RevealSection className="max-w-3xl mb-7 lg:mb-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] mb-4">
            {dict.title}
          </h2>

          <p className="text-base sm:text-lg text-[#EDF3F9]/85 leading-relaxed">
            {dict.subtitle}
          </p>
        </RevealSection>

        {/* 5 Architectural Pillars with Gold Spotlight */}
        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-10 lg:mb-14">
          {dict.pillars.map((pillar) => (
            <StaggerItem key={pillar.code} className="h-full">
              <SpotlightCard className="h-full rounded-2xl bg-[#133B63]/85 border border-white/15 hover:border-[#E5A91A] transition-colors p-6 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono font-bold tracking-widest text-[#E5A91A] tabular-nums">
                    {pillar.code}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-3 mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#EDF3F9]/80 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Industries & Capabilities Strip */}
        <div className="pt-8 lg:pt-12 border-t border-white/20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#E5A91A]">
                {industries.sectionIndex} · {industries.eyebrow}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
                {industries.title}
              </h3>
            </div>
          </div>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {industries.items.map((ind) => (
              <StaggerItem
                key={ind.code}
                className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 p-5 hover:bg-white/15 transition-colors"
              >
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#E5A91A] uppercase">
                  {ind.code}
                </span>
                <h4 className="text-base font-bold text-white mt-2 mb-2">
                  {ind.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#EDF3F9]/80 leading-relaxed">
                  {ind.desc}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
