"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import type { Dictionary } from "@/i18n";
import { asset } from "@/lib/asset";
import {
  RevealSection,
  Tilt3DCard,
} from "@/components/animations/MotionPrimitives";

type ServiceItem = Dictionary["services"]["items"][number];

export function ServicesSection({
  dict,
  onSelectService,
}: {
  dict: Dictionary["services"];
  onSelectService?: (serviceTitle: string) => void;
}) {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  return (
    <section
      id="services"
      className="bg-white text-[#133B63] py-10 lg:py-16 border-b border-[#CBD9E8]"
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

        {/* Editorial Title */}
        <RevealSection className="max-w-3xl mb-7 lg:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#133B63] leading-[1.12] mb-4">
            {dict.title}
          </h2>
          <p className="text-base sm:text-lg text-[#3E526A] leading-relaxed">
            {dict.subtitle}
          </p>
        </RevealSection>

        {/* Asymmetric Engineering Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {dict.items.map((service, index) => {
            const isFeatured = index < 2;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0.92, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.02 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className={
                  isFeatured ? "lg:col-span-6" : "lg:col-span-6 xl:col-span-3"
                }
              >
                <Tilt3DCard className="h-full">
                  <article className="h-full group taste-card rounded-2xl bg-[#F7FAFD] border border-[#CBD9E8] hover:border-[#155B9E] flex flex-col justify-between overflow-hidden shadow-xs">
                <div>
                  {/* Image Container */}
                  <div
                    className={`relative overflow-hidden bg-[#133B63] taste-frame ${
                      isFeatured ? "aspect-[16/10]" : "aspect-[16/11]"
                    }`}
                  >
                    <img
                      src={asset(service.image)}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#133B63]/80 via-[#133B63]/20 to-transparent" />
                    <div className="absolute top-4 start-4 bg-[#133B63]/90 text-[#E5A91A] px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase border border-white/15">
                      {service.code}
                    </div>
                    {/* Awwwards Hover Corner Reticle Brackets */}
                    <span className="pointer-events-none absolute top-3 end-3 w-3 h-3 border-t-2 border-e-2 border-[#E5A91A] opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-1 -translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0" />
                    <span className="pointer-events-none absolute bottom-3 start-3 w-3 h-3 border-b-2 border-s-2 border-[#E5A91A] opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-1 translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0" />
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    <h3 className="text-lg sm:text-xl font-bold text-[#133B63] mb-2.5 group-hover:text-[#155B9E] transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#3E526A] leading-relaxed mb-4">
                      {service.shortDesc}
                    </p>

                    <ul className="space-y-2 border-t border-[#CBD9E8] pt-4">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-[#133B63]/90"
                        >
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#E5A91A] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="px-6 pb-6 pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveService(service)}
                    className="btn-step w-full inline-flex items-center justify-between px-4 py-3 rounded-xl bg-[#133B63] hover:bg-[#155B9E] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    <span>{dict.learnMore}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#E5A91A] rtl:rotate-[-90deg]" />
                  </button>
                </div>
                  </article>
                </Tilt3DCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Technical Scope Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#133B63]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setActiveService(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white text-[#133B63] max-w-2xl w-full rounded-2xl border-t-4 border-[#E5A91A] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="relative h-52 sm:h-64 bg-[#133B63] shrink-0">
                <img
                  src={asset(activeService.image)}
                  alt={activeService.imageAlt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#133B63] via-[#133B63]/40 to-transparent" />
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  aria-label={dict.closeModal}
                  className="absolute top-4 end-4 p-2 rounded-full bg-[#133B63]/90 text-white hover:bg-[#155B9E] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 start-6 end-6">
                  <span className="text-xs font-bold tracking-widest uppercase text-[#E5A91A]">
                    {activeService.code}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                    {activeService.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                <p className="text-base text-[#3E526A] leading-relaxed">
                  {activeService.shortDesc}
                </p>

                <div className="space-y-3">
                  <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#155B9E]">
                    {dict.standardsNote}
                  </p>
                  {activeService.details.map((detail) => (
                    <div
                      key={detail}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F7FAFD] border-s-2 border-[#155B9E]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#E5A91A] shrink-0 mt-0.5" />
                      <span className="text-sm text-[#133B63] leading-relaxed">
                        {detail}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap gap-3 justify-end border-t border-[#CBD9E8]">
                  <button
                    type="button"
                    onClick={() => setActiveService(null)}
                    className="px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#133B63] border border-[#CBD9E8] hover:border-[#155B9E] cursor-pointer"
                  >
                    {dict.closeModal}
                  </button>
                  <a
                    href="#contact"
                    onClick={() => {
                      onSelectService?.(activeService.title);
                      setActiveService(null);
                    }}
                    className="btn-step inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#133B63] hover:bg-[#155B9E] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    <span>{dict.requestService}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#E5A91A] rtl:rotate-[-90deg]" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
