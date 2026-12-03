"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import type { Dictionary } from "@/i18n";
import {
  RevealSection,
  MagneticButton,
} from "@/components/animations/MotionPrimitives";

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

  const activeMode =
    dict.modes.find((m) => m.id === activeModeId) ?? dict.modes[0];
  const selectedNode =
    dict.nodes.find((n) => n.id === selectedNodeId) ?? dict.nodes[0];

  const handleModeChange = (modeId: string) => {
    setActiveModeId(modeId);
    if (modeId === "dga-alert") {
      setSelectedNodeId("power-transformer");
    } else if (modeId === "harmonic-load") {
      setSelectedNodeId("lv-mdb-ats");
    }
  };

  const isAlertMode = activeModeId !== "nominal";

  // SVG node coordinates in 900x340 viewBox (always LTR schematic)
  const svgCoords: Record<string, { x: number; y: number }> = {
    "mv-switchgear": { x: 110, y: 140 },
    "power-transformer": { x: 310, y: 140 },
    "oil-lab": { x: 310, y: 270 },
    "lv-mdb-ats": { x: 540, y: 140 },
    "mcc-earthing": { x: 760, y: 140 },
  };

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
                          ? "bg-[#155B9E] text-white border-[#155B9E]"
                          : "bg-[#E5A91A] text-[#133B63] border-[#E5A91A]"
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

        {/* Main Interactive Grid: SLD Schematic + Engineering Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT: Interactive Single-Line Diagram Canvas */}
          <div className="lg:col-span-7 bg-[#133B63] rounded-2xl border border-[#1D6FB8]/40 p-4 sm:p-6 flex flex-col justify-between relative overflow-hidden shadow-lg">
            <div className="absolute inset-0 bg-industrial-grid opacity-45 pointer-events-none" />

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
                SLD · 33 kV → 400 V
              </span>
            </div>

            {/* Interactive SVG Single-Line Diagram */}
            <div className="relative z-10 w-full overflow-x-auto" dir="ltr">
              <svg
                viewBox="0 0 880 330"
                className="w-full min-w-[560px] h-auto select-none"
                role="img"
                aria-label="Interactive Industrial Power Distribution Single-Line Diagram"
              >
                {/* Main Horizontal Busbar */}
                <line
                  x1="40"
                  y1="140"
                  x2="820"
                  y2="140"
                  stroke="#2B6CB0"
                  strokeWidth="4"
                  strokeLinecap="round"
                />

                {/* Animated Flowing Power Pulses */}
                {!shouldReduceMotion && (
                  <motion.line
                    x1="40"
                    y1="140"
                    x2="820"
                    y2="140"
                    stroke={isAlertMode ? "#E5A91A" : "#63B3ED"}
                    strokeWidth="3"
                    strokeDasharray="10 18"
                    animate={{ strokeDashoffset: [0, -56] }}
                    transition={{
                      duration: isAlertMode ? 1.1 : 1.8,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                )}

                {/* Vertical Branch to Oil & DGA Lab */}
                <line
                  x1="310"
                  y1="175"
                  x2="310"
                  y2="245"
                  stroke={
                    activeModeId === "dga-alert" ? "#E5A91A" : "#4A96D8"
                  }
                  strokeWidth="2.5"
                  strokeDasharray="5 5"
                />

                {/* Earthing Ground Symbol off MCC */}
                <line
                  x1="760"
                  y1="175"
                  x2="760"
                  y2="235"
                  stroke="#63B3ED"
                  strokeWidth="2"
                />
                <line x1="742" y1="235" x2="778" y2="235" stroke="#E5A91A" strokeWidth="2.5" />
                <line x1="749" y1="243" x2="771" y2="243" stroke="#E5A91A" strokeWidth="2" />
                <line x1="755" y1="251" x2="765" y2="251" stroke="#E5A91A" strokeWidth="1.5" />

                {/* Interactive Stage Nodes */}
                {dict.nodes.map((node) => {
                  const pos = svgCoords[node.id];
                  const isSelected = node.id === selectedNodeId;
                  const isAffected =
                    isAlertMode && node.affectedInModes.includes(activeModeId);

                  return (
                    <g
                      key={node.id}
                      transform={`translate(${pos.x}, ${pos.y})`}
                      onClick={() => setSelectedNodeId(node.id)}
                      className="cursor-pointer group"
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedNodeId(node.id);
                        }
                      }}
                      aria-label={node.title}
                    >
                      {/* Outer Pulse Ring when Selected or Alerted */}
                      {(isSelected || isAffected) && (
                        <circle
                          r="42"
                          fill="none"
                          stroke={isAffected ? "#E5A91A" : "#63B3ED"}
                          strokeWidth="1.5"
                          strokeOpacity="0.65"
                          strokeDasharray={isAffected ? "4 3" : undefined}
                        />
                      )}

                      {/* Node Circle */}
                      <circle
                        r="34"
                        fill={
                          isSelected
                            ? "#E5A91A"
                            : isAffected
                            ? "#1D6FB8"
                            : "#0F2E4F"
                        }
                        stroke={
                          isSelected
                            ? "#FFFFFF"
                            : isAffected
                            ? "#E5A91A"
                            : "#4A96D8"
                        }
                        strokeWidth={isSelected ? "3" : "2"}
                      />

                      {/* Engineering Symbol / Code */}
                      <text
                        y="-4"
                        textAnchor="middle"
                        fill={isSelected ? "#133B63" : "#E5A91A"}
                        fontSize="11"
                        fontWeight="800"
                        fontFamily="monospace"
                      >
                        {node.step}
                      </text>
                      <text
                        y="12"
                        textAnchor="middle"
                        fill={isSelected ? "#133B63" : "#FFFFFF"}
                        fontSize="9.5"
                        fontWeight="700"
                      >
                        {node.voltage}
                      </text>

                      {/* Label Below/Above */}
                      <text
                        y={node.id === "oil-lab" ? "54" : "-48"}
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="11"
                        fontWeight="700"
                      >
                        {node.shortLabel}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Scenario Summary Strip + Mobile Quick Stage Selector */}
            <div className="relative z-10 mt-4 pt-4 border-t border-white/15 space-y-3">
              <p className="text-xs sm:text-sm text-[#EDF3F9]/90 leading-relaxed">
                {activeMode.summary}
              </p>

              <div className="flex flex-wrap gap-1.5 lg:hidden">
                {dict.nodes.map((node) => {
                  const active = node.id === selectedNodeId;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedNodeId(node.id)}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border cursor-pointer ${
                        active
                          ? "bg-[#E5A91A] text-[#133B63] border-white"
                          : "bg-[#174675] text-white border-white/15"
                      }`}
                    >
                      {node.step} · {node.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: Live Engineering Inspector Panel */}
          <div className="lg:col-span-5 bg-[#F7FAFD] rounded-2xl border border-[#CBD9E8] p-6 sm:p-7 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedNode.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="space-y-5"
              >
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#CBD9E8]">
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
                    {selectedNode.tests.map((test) => (
                      <li
                        key={test}
                        className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-[#CBD9E8] text-xs sm:text-sm text-[#133B63]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#E5A91A] shrink-0 mt-0.5" />
                        <span>{test}</span>
                      </li>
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
