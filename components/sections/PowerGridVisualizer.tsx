"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Zap,
} from "lucide-react";
import type { Dictionary } from "@/i18n";
import { asset } from "@/lib/asset";
import {
  RevealSection,
  MagneticButton,
} from "@/components/animations/MotionPrimitives";

const STAGE_IMAGES: Record<string, string> = {
  "mv-switchgear": "/images/industrial/switchgear-room.jpg",
  "power-transformer": "/images/industrial/substation-hero.jpg",
  "oil-lab": "/images/industrial/oil-lab.jpg",
  "lv-mdb-ats": "/images/triplem/ats-panel.jpg",
  "mcc-earthing": "/images/triplem/vfd-panel.jpg",
};

const EASE = [0.22, 1, 0.36, 1] as const;

export function PowerGridVisualizer({
  dict,
  onSelectService,
}: {
  dict: Dictionary["visualizer"];
  onSelectService?: (serviceTitle: string) => void;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [activeModeId, setActiveModeId] = useState(dict.modes[0].id);
  const [selectedNodeId, setSelectedNodeId] = useState(dict.nodes[1].id);
  const [scanKey, setScanKey] = useState(0);

  const activeMode =
    dict.modes.find((m) => m.id === activeModeId) ?? dict.modes[0];
  const selectedNode =
    dict.nodes.find((n) => n.id === selectedNodeId) ?? dict.nodes[0];

  const handleModeChange = (modeId: string) => {
    setActiveModeId(modeId);
    setScanKey((k) => k + 1);
    if (modeId === "dga-alert") {
      setSelectedNodeId("power-transformer");
    } else if (modeId === "harmonic-load") {
      setSelectedNodeId("lv-mdb-ats");
    }
  };

  const handleSelectNode = (nodeId: string) => {
    setSelectedNodeId(nodeId);
    setScanKey((k) => k + 1);
  };

  const isAlertMode = activeModeId !== "nominal";
  const currentImage =
    STAGE_IMAGES[selectedNode.id] ?? "/images/industrial/substation-hero.jpg";

  return (
    <section
      id="visualizer"
      className="bg-white text-[#133B63] py-10 lg:py-16 border-b border-[#CBD9E8]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header Strip */}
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

        {/* Title + Scenario Mode Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <RevealSection className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#133B63] leading-[1.12] mb-3">
              {dict.title}
            </h2>
            <p className="text-sm sm:text-base text-[#3E526A] leading-relaxed">
              {dict.subtitle}
            </p>
          </RevealSection>

          <div className="shrink-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#155B9E] mb-2">
              {dict.modeLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {dict.modes.map((mode) => {
                const active = mode.id === activeModeId;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => handleModeChange(mode.id)}
                    className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                      active
                        ? mode.id === "nominal"
                          ? "bg-[#155B9E] text-white border-[#155B9E] shadow-xs"
                          : "bg-[#E5A91A] text-[#133B63] border-[#E5A91A] shadow-xs"
                        : "bg-[#F7FAFD] text-[#133B63] border-[#CBD9E8] hover:border-[#155B9E]"
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Interactive Grid: Photographic Stage Explorer + Engineering Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT: Animated Photographic Power-Flow Showcase */}
          <div className="lg:col-span-7 bg-[#133B63] rounded-2xl border border-[#1D6FB8]/40 p-4 sm:p-6 flex flex-col justify-between relative overflow-hidden shadow-lg">
            <div className="absolute inset-0 bg-industrial-grid opacity-40 pointer-events-none" />

            {/* Live Scenario Status Bar */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-white/15">
              <div className="inline-flex items-center gap-2">
                {isAlertMode ? (
                  <AlertTriangle className="w-4 h-4 text-[#E5A91A] animate-pulse" />
                ) : (
                  <Activity className="w-4 h-4 text-[#4ADE80]" />
                )}
                <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-white">
                  {activeMode.status}
                </span>
              </div>
              <span className="text-[10px] font-mono text-[#E5A91A] uppercase">
                33 kV → 400 V · IEEE / IEC
              </span>
            </div>

            {/* Animated 5-Stage Power Busbar Pipeline (Responsive, Zero Clipping) */}
            <div className="relative z-10 mb-4 px-1">
              <div className="relative flex items-center justify-between gap-1">
                {/* Connecting Animated Busbar Line */}
                <div className="absolute top-4 inset-x-4 h-[2px] bg-white/15 overflow-hidden">
                  {!shouldReduceMotion && (
                    <motion.div
                      animate={{ x: ["-100%", "200%"] }}
                      transition={{
                        duration: isAlertMode ? 1.5 : 2.4,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className={`h-full w-1/3 ${
                        isAlertMode
                          ? "bg-gradient-to-r from-transparent via-[#E5A91A] to-transparent"
                          : "bg-gradient-to-r from-transparent via-[#63B3ED] to-transparent"
                      }`}
                    />
                  )}
                </div>

                {dict.nodes.map((node) => {
                  const isSelected = node.id === selectedNodeId;
                  const isAffected =
                    isAlertMode && node.affectedInModes.includes(activeModeId);
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => handleSelectNode(node.id)}
                      className="relative z-10 flex flex-col items-center gap-1.5 group cursor-pointer focus:outline-none"
                    >
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-mono font-extrabold border-2 transition-all ${
                          isSelected
                            ? "bg-[#E5A91A] text-[#133B63] border-white scale-110 shadow-md"
                            : isAffected
                            ? "bg-[#1D6FB8] text-white border-[#E5A91A]"
                            : "bg-[#0F2E4F] text-[#EDF3F9] border-white/25 group-hover:border-[#E5A91A]"
                        }`}
                      >
                        {node.step}
                      </span>
                      <span
                        className={`hidden sm:block text-[10px] font-semibold tracking-wide transition-colors ${
                          isSelected ? "text-[#E5A91A]" : "text-white/75"
                        }`}
                      >
                        {node.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Photographic Visual Frame with Laser Diagnostic Sweep */}
            <div className="relative z-10 aspect-[16/10] sm:aspect-[16/9] rounded-xl overflow-hidden border border-white/20 bg-[#0F2E4F] shadow-xl">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedNode.id}
                  src={asset(currentImage)}
                  alt={selectedNode.title}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0.3, scale: 1.06 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0.3 }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className="w-full h-full object-cover absolute inset-0"
                />
              </AnimatePresence>

              {/* Soft Royal-Azure Vignette */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(19,59,99,0.25) 0%, rgba(19,59,99,0.08) 45%, rgba(19,59,99,0.88) 100%)",
                }}
              />

              {/* Animated Gold Laser Calibration Sweep on Stage/Mode Change */}
              {!shouldReduceMotion && (
                <motion.div
                  key={scanKey}
                  initial={{ top: "0%", opacity: 0.9 }}
                  animate={{ top: "100%", opacity: 0 }}
                  transition={{ duration: 0.95, ease: "easeInOut" }}
                  className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#E5A91A] to-transparent shadow-[0_0_16px_#E5A91A] pointer-events-none z-20"
                />
              )}

              {/* Top-Start Voltage Badge */}
              <div className="absolute top-3 start-3 z-20 inline-flex items-center gap-2 bg-[#133B63]/85 backdrop-blur-md text-white px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border border-white/20">
                <Zap className="w-3 h-3 text-[#E5A91A]" />
                <span>{selectedNode.voltage}</span>
                <span className="text-white/40">·</span>
                <span className="text-[#E5A91A]">{selectedNode.standards}</span>
              </div>

              {/* Floating Glassmorphic Telemetry Summary */}
              <div className="absolute bottom-3 inset-x-3 z-20 bg-[#133B63]/88 backdrop-blur-xl border border-white/20 rounded-xl p-3.5 sm:p-4 animate-telemetry-float">
                <p className="text-xs sm:text-sm font-bold text-white">
                  {selectedNode.step} · {selectedNode.title}
                </p>
                <p className="text-[11px] sm:text-xs text-[#EDF3F9]/85 mt-1 leading-relaxed">
                  {activeMode.summary}
                </p>
              </div>
            </div>

            {/* Bottom 5 Photographic Thumbnail Cards */}
            <div className="relative z-10 mt-4 grid grid-cols-5 gap-2">
              {dict.nodes.map((node) => {
                const isSelected = node.id === selectedNodeId;
                const thumb = STAGE_IMAGES[node.id];
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => handleSelectNode(node.id)}
                    className={`group relative rounded-xl overflow-hidden border transition-all text-start cursor-pointer ${
                      isSelected
                        ? "border-[#E5A91A] ring-2 ring-[#E5A91A]/40"
                        : "border-white/15 opacity-75 hover:opacity-100 hover:border-white/40"
                    }`}
                  >
                    <div className="aspect-[16/10] bg-[#0F2E4F] overflow-hidden">
                      <img
                        src={asset(thumb)}
                        alt={node.shortLabel}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-1.5 bg-[#0F2E4F]/95">
                      <p className="text-[9px] font-mono font-bold text-[#E5A91A] truncate">
                        {node.step}
                      </p>
                      <p className="text-[10px] font-semibold text-white truncate">
                        {node.shortLabel}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Live Engineering Inspector Panel */}
          <div className="lg:col-span-5 bg-[#F7FAFD] rounded-2xl border border-[#CBD9E8] p-6 sm:p-7 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedNode.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#CBD9E8]">
                  <span className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#155B9E] bg-white border border-[#CBD9E8] px-3 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E5A91A]" />
                    STAGE {selectedNode.step} · {selectedNode.voltage}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#155B9E]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#E5A91A]" />
                    {selectedNode.standards}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-extrabold text-[#133B63] mb-2">
                    {selectedNode.title}
                  </h3>
                  <p className="text-sm text-[#3E526A] leading-relaxed">
                    {selectedNode.role}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#155B9E] mb-3">
                    {dict.nodeSpecsLabel}
                  </p>
                  <ul className="space-y-2.5">
                    {selectedNode.tests.map((test, idx) => (
                      <motion.li
                        key={test}
                        initial={
                          shouldReduceMotion ? false : { opacity: 0, x: -8 }
                        }
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.28,
                          delay: idx * 0.05,
                          ease: EASE,
                        }}
                        className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-[#CBD9E8] hover:border-[#155B9E] transition-colors text-xs sm:text-sm text-[#133B63]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#E5A91A] shrink-0 mt-0.5" />
                        <span>{test}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="pt-5 mt-5 border-t border-[#CBD9E8]">
              <MagneticButton strength={0.15} className="w-full">
                <a
                  href="#contact"
                  onClick={() => onSelectService?.(selectedNode.serviceMatch)}
                  className="btn-step w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#155B9E] hover:bg-[#1D6FB8] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-xs"
                >
                  <span>{dict.ctaService}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#E5A91A] rtl:rotate-[-90deg]" />
                </a>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
