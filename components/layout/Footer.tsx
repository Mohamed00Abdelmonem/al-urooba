import React from "react";
import type { Dictionary } from "@/i18n";
import { asset } from "@/lib/asset";

export function Footer({ dict }: { dict: Dictionary }) {
  return (
    <footer className="bg-[#133B63] text-white pt-10 pb-8 lg:pt-14 lg:pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-7 lg:gap-10 pb-8 lg:pb-10 border-b border-white/10">
          {/* Brand Overview */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white p-0.5 overflow-hidden shrink-0">
                <img
                  src={asset("/images/alurooba-logo.jpg")}
                  alt="Al-Urooba International"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-lg font-extrabold tracking-[0.12em] uppercase text-white">
                  {dict.nav.brandName}
                </span>
                <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#E5A91A] mt-1">
                  {dict.nav.brandSub}
                </span>
              </div>
            </div>
            <p className="text-sm text-[#EDF3F9]/75 leading-relaxed">
              {dict.footer.description}
            </p>
            <p className="text-xs font-semibold tracking-wider text-[#E5A91A]">
              {dict.footer.standardsNote}
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#E5A91A] mb-4">
              {dict.footer.navTitle}
            </h4>
            <ul className="space-y-2.5 text-sm text-[#EDF3F9]/80">
              <li>
                <a href="#hero" className="hover:text-white transition-colors">
                  {dict.nav.home}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  {dict.nav.about}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  {dict.nav.services}
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-white transition-colors">
                  {dict.nav.projects}
                </a>
              </li>
              <li>
                <a href="#tams" className="hover:text-white transition-colors">
                  {dict.nav.tams}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  {dict.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#E5A91A] mb-4">
              {dict.footer.servicesTitle}
            </h4>
            <ul className="space-y-2.5 text-sm text-[#EDF3F9]/80">
              {dict.services.items.map((srv) => (
                <li key={srv.id}>
                  <a
                    href="#services"
                    className="hover:text-white transition-colors"
                  >
                    {srv.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Engineering Desk */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#E5A91A]">
              {dict.footer.contactTitle}
            </h4>
            <p className="text-xs text-[#EDF3F9]/75 leading-relaxed">
              {dict.contact.hqNote}
            </p>
            <p className="text-xs text-[#EDF3F9]/75 leading-relaxed">
              {dict.contact.responseNote}
            </p>
            <a
              href={`mailto:${dict.contact.emailPlaceholderValue}`}
              className="block text-sm font-semibold text-white hover:text-[#E5A91A] transition-colors"
            >
              {dict.contact.emailPlaceholderValue}
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EDF3F9]/60">
          <p>{dict.footer.copyright}</p>
          <p>Al-Urooba International · Electrical & Industrial Engineering</p>
        </div>
      </div>
    </footer>
  );
}
