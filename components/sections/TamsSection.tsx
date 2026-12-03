"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, ArrowUpRight, Activity } from "lucide-react";
import type { Dictionary } from "@/i18n";
import { asset } from "@/lib/asset";
import {
  RevealSection,
  MagneticButton,
  BackgroundAmbientGlow,
  SvgWaveformIndicator,
} from "@/components/animations/MotionPrimitives";

export function TamsSection({
  dict,
  onRequestDemo,
}: {
  dict: Dictionary["tams"];
  onRequestDemo?: () => void;
}) {
  const [activeTabId, setActiveTabId] = useState(dict.tabs[0].id);
  const activeTab =
    dict.tabs.find((t) => t.id === activeTabId) ?? dict.tabs[0];

  return (
    <section
      id="tams"
      className="relative bg-[#133B63] text-white py-10 lg:py-16 overflow-hidden bg-industrial-grid border-b border-white/10"
    >
      <BackgroundAmbientGlow />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header Strip */}
        <div className="flex items-center justify-between pb-4 mb-6 lg:mb-8 border-b border-white/15">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#E5A91A]" />
            <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-white">
              {dict.sectionIndex} / {dict.eyebrow}
            </span>
          </div>
          <span className="text-[10px] font-mono text-[#E5A91A] uppercase tracking-widest bg-white/5 border border-white/15 px-3 py-1 rounded-md font-bold">
            {dict.sectionTag}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
          {/* Left Column: Engineering Software Narrative */}
          <div className="lg:col-span-5">
            <RevealSection>
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase text-[#E5A91A] mb-4">
                <Cpu className="w-4 h-4" />
                <span>TAMS PLATFORM</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.12] mb-5">
                {dict.title}
              </h2>

              <p className="text-base text-[#EDF3F9]/80 leading-relaxed mb-8">
                {dict.subtitle}
              </p>
            </RevealSection>

            {/* Platform Capability Cards */}
            <div className="grid grid-cols-2 gap-3.5 mb-8">
              {dict.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-[#174675]/90 border border-white/10 rounded-xl p-4 border-s-2 border-s-[#E5A91A]"
                >
                  <div className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs text-[#EDF3F9]/75 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Pill CTAs */}
            <div className="flex flex-wrap gap-3">
              <MagneticButton strength={0.18}>
                <a
                  href="#contact"
                  onClick={() => onRequestDemo?.()}
                  className="btn-step inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#E5A91A] hover:bg-[#f0b932] text-[#133B63] text-xs font-extrabold uppercase tracking-wider transition-colors"
                >
                  <span>{dict.ctaDemo}</span>
                  <ArrowUpRight className="w-4 h-4 rtl:rotate-[-90deg]" />
                </a>
              </MagneticButton>

              <a
                href="#contact"
                className="btn-step inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-transparent hover:bg-white/10 text-white border border-white/25 text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <span>{dict.ctaSurvey}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Diagnostic Workstation */}
          <div className="lg:col-span-7">
            <div className="bg-[#174675] rounded-2xl border border-white/15 shadow-2xl overflow-hidden">
              <div className="px-4 sm:px-6 py-3.5 bg-[#0F2E4F] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Activity className="w-4 h-4 text-[#E5A91A]" />
                  <span className="text-xs font-bold tracking-widest uppercase text-[#EDF3F9]">
                    TAMS · DIAGNOSTIC WORKSPACE
                  </span>
                  <SvgWaveformIndicator />
                </div>
                <span className="text-[11px] font-mono text-[#E5A91A]/90">
                  IEC / IEEE · DGA ENGINE
                </span>
              </div>

              {/* Sliding Module Tabs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-white/10 bg-[#133B63]/60">
                {dict.tabs.map((tab) => {
                  const isActive = tab.id === activeTab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTabId(tab.id)}
                      className={`relative px-3 py-3 text-xs font-semibold text-start transition-colors cursor-pointer ${
                        isActive
                          ? "text-white bg-[#155B9E]/40"
                          : "text-[#EDF3F9]/65 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      <span>{tab.label}</span>
                      {isActive && (
                        <motion.span
                          layoutId="tamsActiveTab"
                          transition={{
                            type: "spring",
                            stiffness: 340,
                            damping: 30,
                          }}
                          className="absolute bottom-0 inset-x-0 h-[2px] bg-[#E5A91A]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Active Screenshot & Description */}
              <div className="p-4 sm:p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="relative aspect-[16/10] rounded-xl bg-[#0F2E4F] border border-white/10 overflow-hidden mb-5">
                      <img
                        src={asset(activeTab.image)}
                        alt={activeTab.imageAlt}
                        className="w-full h-full object-contain bg-[#0F2E4F]"
                      />
                    </div>

                    <div className="border-t border-white/10 pt-4">
                      <h3 className="text-base sm:text-lg font-bold text-white">
                        {activeTab.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#EDF3F9]/75 mt-1 leading-relaxed">
                        {activeTab.desc}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
