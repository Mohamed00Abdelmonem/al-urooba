"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Info, MapPin, Building2, X, Check } from "lucide-react";
import type { Dictionary } from "@/i18n";
import { asset } from "@/lib/asset";
import {
  RevealSection,
  Tilt3DCard,
} from "@/components/animations/MotionPrimitives";

type ProjectItem = Dictionary["projects"]["items"][number];

export function ProjectsSection({ dict }: { dict: Dictionary["projects"] }) {
  const [filter, setFilter] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filterKeys = [
    { key: "all", label: dict.filters.all },
    { key: "transformers", label: dict.filters.transformers },
    { key: "panels", label: dict.filters.panels },
    { key: "maintenance", label: dict.filters.maintenance },
  ];

  const filtered =
    filter === "all"
      ? dict.items
      : dict.items.filter((item) => item.category === filter);

  return (
    <section
      id="projects"
      className="bg-[#F7FAFD] text-[#133B63] py-10 lg:py-16 border-b border-[#CBD9E8]"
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

        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 lg:gap-8 mb-6">
          <RevealSection className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#133B63] leading-[1.12] mb-4">
              {dict.title}
            </h2>

            <p className="text-base text-[#3E526A] leading-relaxed">
              {dict.subtitle}
            </p>
          </RevealSection>

          {/* Sliding Pill Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {filterKeys.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`relative px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                    active
                      ? "text-white border-[#133B63]"
                      : "bg-white text-[#133B63] border-[#CBD9E8] hover:border-[#155B9E]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#133B63] -z-0"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Transparent Verification Notice */}
        <div className="mb-6 lg:mb-8 p-4 rounded-xl bg-white border border-[#CBD9E8] border-s-4 border-s-[#E5A91A] flex items-start gap-3">
          <Info className="w-4 h-4 text-[#B8830B] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[#3E526A] leading-relaxed">
            {dict.placeholderNotice}
          </p>
        </div>

        {/* Editorial Portfolio Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0.92, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
              >
                <Tilt3DCard className="h-full">
                  <article
                    onClick={() => setSelectedProject(project)}
                    className="h-full group taste-card cursor-pointer rounded-2xl bg-[#133B63] text-white overflow-hidden border border-[#1A3554] hover:border-[#E5A91A] transition-colors flex flex-col shadow-md"
                  >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#174675] taste-frame">
                  <img
                    src={asset(project.image)}
                    alt={project.imageAlt}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#133B63] via-[#133B63]/35 to-transparent" />
                  <div className="absolute top-4 start-4 bg-[#133B63]/90 border border-white/20 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase text-[#EDF3F9]">
                    {project.badge}
                  </div>
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#E5A91A] font-semibold uppercase tracking-wider mb-3">
                      <span className="inline-flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5" />
                        {project.industry}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[#EDF3F9]/75">
                        <MapPin className="w-3.5 h-3.5 text-[#E5A91A]" />
                        {project.location}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-[#E5A91A] transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-sm text-[#EDF3F9]/80 leading-relaxed mb-6">
                      {project.scope}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-white">
                    <span>{dict.viewDetails}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#E5A91A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:rotate-[-90deg]" />
                  </div>
                </div>
                  </article>
                </Tilt3DCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Scope Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#133B63]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white text-[#133B63] max-w-2xl w-full rounded-2xl border-t-4 border-[#E5A91A] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="relative h-56 bg-[#133B63] shrink-0">
                <img
                  src={asset(selectedProject.image)}
                  alt={selectedProject.imageAlt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#133B63] via-[#133B63]/30 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label={dict.closeDetails}
                  className="absolute top-4 end-4 p-2 rounded-full bg-[#133B63]/90 text-white hover:bg-[#155B9E] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 start-6 end-6">
                  <span className="inline-block px-3 py-0.5 rounded-full bg-[#E5A91A] text-[#133B63] text-[10px] font-bold uppercase tracking-wider mb-2">
                    {selectedProject.badge}
                  </span>
                  <h3 className="text-2xl font-extrabold text-white">
                    {selectedProject.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-[#F7FAFD] border border-[#CBD9E8]">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#155B9E]">
                      {dict.fields.client}
                    </p>
                    <p className="text-sm font-semibold text-[#133B63] mt-1">
                      {selectedProject.client}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#155B9E]">
                      {dict.fields.industry}
                    </p>
                    <p className="text-sm font-semibold text-[#133B63] mt-1">
                      {selectedProject.industry}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#155B9E]">
                      {dict.fields.location}
                    </p>
                    <p className="text-sm font-semibold text-[#133B63] mt-1">
                      {selectedProject.location}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#155B9E] mb-2">
                    {dict.fields.scope}
                  </p>
                  <p className="text-sm text-[#3E526A] leading-relaxed">
                    {selectedProject.scope}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#155B9E] mb-3">
                    {dict.fields.specs}
                  </p>
                  <ul className="space-y-2">
                    {selectedProject.specs.map((spec) => (
                      <li
                        key={spec}
                        className="flex items-start gap-2.5 text-sm text-[#133B63]"
                      >
                        <Check className="w-4 h-4 text-[#E5A91A] shrink-0 mt-0.5" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#CBD9E8] flex justify-end">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="px-6 py-2.5 rounded-full bg-[#133B63] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#155B9E] transition-colors cursor-pointer"
                  >
                    {dict.closeDetails}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
