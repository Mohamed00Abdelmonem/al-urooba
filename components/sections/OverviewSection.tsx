"use client";

import React from "react";
import type { Dictionary } from "@/i18n";
import { asset } from "@/lib/asset";
import {
  RevealSection,
  ImageRevealMask,
  ScrollScaleFrame,
  ParallaxFloat,
  StaggerGroup,
  StaggerItem,
} from "@/components/animations/MotionPrimitives";

export function OverviewSection({ dict }: { dict: Dictionary["overview"] }) {
  return (
    <section
      id="about"
      className="relative bg-[#F7FAFD] text-[#133B63] py-10 lg:py-16 border-b border-[#CBD9E8] bg-industrial-grid-light"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* SmartSpace-style Section Header Strip */}
        <div className="flex items-center justify-between pb-4 mb-6 lg:mb-8 border-b border-[#CBD9E8]">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#155B9E]" />
            <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#133B63]">
              {dict.sectionIndex} / {dict.eyebrow}
            </span>
          </div>
          <span className="text-[10px] font-mono text-[#155B9E] uppercase tracking-widest bg-[#EDF3F9] border border-[#CBD9E8] px-3 py-1 rounded-md font-bold">
            {dict.sectionTag}
          </span>
        </div>

        {/* Balanced 12-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left Column on Desktop (Below text on Mobile): Industrial Visual + Floating Telemetry Card */}
          <div className="lg:col-span-6 order-2 lg:order-1 relative group">
            <ImageRevealMask>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#133B63] shadow-lg border border-[#CBD9E8] taste-frame">
                <ScrollScaleFrame className="w-full h-full">
                  <img
                    src={asset("/images/industrial/substation-hero.jpg")}
                    alt="High-voltage electrical substation and power transformer facility"
                    className="w-full h-full object-cover"
                  />
                </ScrollScaleFrame>
                <div className="absolute inset-0 bg-gradient-to-t from-[#133B63]/70 via-transparent to-[#133B63]/15 pointer-events-none" />

                {/* Top Corner Calibration Badge */}
                <div className="absolute top-4 start-4 z-10 flex items-center gap-2 bg-[#133B63]/85 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-[10px] uppercase tracking-wider font-semibold border border-white/15">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E5A91A] animate-pulse" />
                  <span>{dict.imageCaptionBadge}</span>
                </div>

                {/* Floating Glassmorphic Engineering Card with Scroll Parallax */}
                <ParallaxFloat
                  offset={12}
                  className="absolute bottom-4 end-4 z-10 p-4 rounded-xl bg-white/95 backdrop-blur-xl border border-[#CBD9E8] max-w-[320px] shadow-xl animate-telemetry-float"
                >
                  <div className="flex items-center justify-between gap-3 mb-1">
                    <p className="font-bold text-sm text-[#133B63]">
                      {dict.imageCaptionTitle}
                    </p>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#EDF3F9] text-[#155B9E] font-bold shrink-0">
                      MV / LV
                    </span>
                  </div>
                  <p className="text-xs text-[#3E526A] leading-snug">
                    {dict.imageCaptionSub}
                  </p>
                </ParallaxFloat>
              </div>
            </ImageRevealMask>
          </div>

          {/* Right Column on Desktop (First on Mobile): Editorial Narrative + Numbered Capability Cards */}
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <RevealSection>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-[#133B63] leading-[1.12] mb-5">
                {dict.title}{" "}
                <span className="text-[#155B9E] block mt-1">
                  {dict.titleHighlight}
                </span>
              </h2>

              <p className="text-base sm:text-lg text-[#133B63]/90 font-medium leading-relaxed mb-4">
                {dict.lead}
              </p>

              <p className="text-sm sm:text-base text-[#3E526A] leading-relaxed">
                {dict.body}
              </p>
            </RevealSection>

            {/* SmartSpace-style 2-Column Numbered Feature Cards */}
            <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {dict.pillars.map((pillar) => (
                <StaggerItem
                  key={pillar.num}
                  className="p-5 rounded-2xl bg-white border border-[#CBD9E8] hover:border-[#155B9E] taste-card shadow-xs space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold text-[#155B9E] bg-[#EDF3F9] px-2.5 py-0.5 rounded">
                      {pillar.num}
                    </span>
                    <span className="text-[10px] uppercase font-bold text-[#B8830B] tracking-wider">
                      {pillar.tag}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-[#133B63]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#3E526A] leading-relaxed">
                    {pillar.desc}
                  </p>
                </StaggerItem>
              ))}
            </StaggerGroup>

            {/* Mission & Vision Hairline Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-5 border-t border-[#CBD9E8]">
              <div className="border-s-2 border-[#E5A91A] ps-4">
                <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#B8830B] mb-1.5">
                  {dict.missionLabel}
                </p>
                <p className="text-xs sm:text-sm text-[#3E526A] leading-relaxed">
                  {dict.mission}
                </p>
              </div>
              <div className="border-s-2 border-[#155B9E] ps-4">
                <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#155B9E] mb-1.5">
                  {dict.visionLabel}
                </p>
                <p className="text-xs sm:text-sm text-[#3E526A] leading-relaxed">
                  {dict.vision}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
