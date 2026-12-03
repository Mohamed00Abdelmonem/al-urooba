"use client";

import React, { useState } from "react";
import { Building2, Wrench, Mail, CheckCircle2, ArrowRight } from "lucide-react";
import type { Dictionary } from "@/i18n";
import { RevealSection } from "@/components/animations/MotionPrimitives";

export function ContactSection({
  dict,
  selectedService,
  onServiceChange,
}: {
  dict: Dictionary["contact"];
  selectedService?: string;
  onServiceChange?: (service: string) => void;
}) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [localService, setLocalService] = useState(dict.form.services[0]);
  const [description, setDescription] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const service = selectedService || localService;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="bg-[#F7FAFD] text-[#133B63] py-10 lg:py-16 border-b border-[#CBD9E8]"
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-14">
          {/* Left: Engineering Desk Info */}
          <div className="lg:col-span-5">
            <RevealSection>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#133B63] leading-[1.12] mb-4">
                {dict.title}
              </h2>

              <p className="text-base text-[#3E526A] leading-relaxed mb-6 lg:mb-8">
                {dict.subtitle}
              </p>
            </RevealSection>

            <div className="space-y-6 rounded-2xl bg-[#133B63] text-white p-7 sm:p-8 border-t-4 border-[#E5A91A] shadow-lg">
              <div className="flex items-start gap-3.5">
                <Building2 className="w-5 h-5 text-[#E5A91A] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-bold tracking-widest uppercase text-[#E5A91A]">
                    {dict.hqLabel}
                  </p>
                  <p className="text-sm text-[#EDF3F9]/90 mt-1 leading-relaxed">
                    {dict.hqNote}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-white/10">
                <Wrench className="w-5 h-5 text-[#E5A91A] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-bold tracking-widest uppercase text-[#E5A91A]">
                    {dict.responseLabel}
                  </p>
                  <p className="text-sm text-[#EDF3F9]/90 mt-1 leading-relaxed">
                    {dict.responseNote}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-white/10">
                <Mail className="w-5 h-5 text-[#E5A91A] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-bold tracking-widest uppercase text-[#E5A91A]">
                    {dict.emailLabel}
                  </p>
                  <a
                    href={`mailto:${dict.emailPlaceholderValue}`}
                    className="block text-sm text-[#EDF3F9] hover:text-[#E5A91A] transition-colors mt-1"
                  >
                    {dict.emailPlaceholderValue}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Quote & Engineering Request Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white border border-[#CBD9E8] p-6 sm:p-10 shadow-sm">
              {submitted ? (
                <div className="py-12 text-center space-y-5">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#133B63] text-[#E5A91A]">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#133B63]">
                    {dict.form.successTitle}
                  </h3>
                  <p className="text-sm sm:text-base text-[#3E526A] max-w-lg mx-auto leading-relaxed">
                    {dict.form.successBody}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setCompany("");
                      setEmail("");
                      setPhone("");
                      setDescription("");
                    }}
                    className="btn-step px-6 py-3 rounded-full bg-[#133B63] hover:bg-[#155B9E] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    {dict.form.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#133B63] mb-2">
                        {dict.form.name} *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={dict.form.namePlaceholder}
                        className="w-full px-4 py-3 rounded-xl bg-[#F7FAFD] border border-[#CBD9E8] focus:border-[#155B9E] focus:bg-white focus:outline-none text-sm text-[#133B63]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#133B63] mb-2">
                        {dict.form.company} *
                      </label>
                      <input
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder={dict.form.companyPlaceholder}
                        className="w-full px-4 py-3 rounded-xl bg-[#F7FAFD] border border-[#CBD9E8] focus:border-[#155B9E] focus:bg-white focus:outline-none text-sm text-[#133B63]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#133B63] mb-2">
                        {dict.form.email} *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={dict.form.emailPlaceholder}
                        className="w-full px-4 py-3 rounded-xl bg-[#F7FAFD] border border-[#CBD9E8] focus:border-[#155B9E] focus:bg-white focus:outline-none text-sm text-[#133B63]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#133B63] mb-2">
                        {dict.form.phone} *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={dict.form.phonePlaceholder}
                        dir="ltr"
                        className="w-full px-4 py-3 rounded-xl bg-[#F7FAFD] border border-[#CBD9E8] focus:border-[#155B9E] focus:bg-white focus:outline-none text-sm text-[#133B63]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#133B63] mb-2">
                      {dict.form.service} *
                    </label>
                    <select
                      value={service}
                      onChange={(e) => {
                        setLocalService(e.target.value);
                        onServiceChange?.(e.target.value);
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-[#F7FAFD] border border-[#CBD9E8] focus:border-[#155B9E] focus:bg-white focus:outline-none text-sm text-[#133B63]"
                    >
                      {dict.form.services.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                      {!dict.form.services.includes(service) && (
                        <option value={service}>{service}</option>
                      )}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#133B63] mb-2">
                      {dict.form.description} *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder={dict.form.descriptionPlaceholder}
                      className="w-full px-4 py-3 rounded-xl bg-[#F7FAFD] border border-[#CBD9E8] focus:border-[#155B9E] focus:bg-white focus:outline-none text-sm text-[#133B63] resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-step w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#133B63] hover:bg-[#155B9E] text-white text-xs font-bold uppercase tracking-wider cursor-pointer shadow-sm"
                  >
                    <span>{dict.form.submit}</span>
                    <ArrowRight className="w-4 h-4 text-[#E5A91A] rtl:rotate-180" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
