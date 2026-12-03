"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Globe, ArrowUpRight } from "lucide-react";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { asset } from "@/lib/asset";
import { MagneticButton } from "@/components/animations/MotionPrimitives";

interface NavbarProps {
  dict: Dictionary["nav"];
  locale: Locale;
}

export function Navbar({ dict, locale }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currentHash, setCurrentHash] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const updateHash = () => setCurrentHash(window.location.hash || "");
    updateHash();
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  const otherLocale: Locale = locale === "en" ? "ar" : "en";
  const switchHref = `/${otherLocale}${currentHash}`;

  const navLinks = [
    { label: dict.home, href: "#hero" },
    { label: dict.about, href: "#about" },
    { label: dict.services, href: "#services" },
    { label: dict.projects, href: "#projects" },
    { label: dict.tams, href: "#tams" },
    { label: dict.contact, href: "#contact" },
  ];

  return (
    <header
      className={`sticky top-0 inset-x-0 z-50 h-[80px] transition-all duration-300 border-b ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-[#CBD9E8] shadow-sm"
          : "bg-[#F7FAFD]/95 backdrop-blur-sm border-[#CBD9E8]"
      }`}
    >
      <div className="max-w-[1440px] mx-auto h-full px-4 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
        {/* Left: Enhanced Al-Urooba International Logo + Wordmark */}
        <a
          href="#hero"
          className="flex items-center gap-3 shrink-0 group focus:outline-none"
        >
          <div className="w-11 h-11 rounded-full bg-white border border-[#CBD9E8] p-0.5 overflow-hidden shadow-xs group-hover:border-[#155B9E] transition-colors">
            <img
              src={asset("/images/alurooba-logo.jpg")}
              alt="Al-Urooba International"
              className="w-full h-full object-contain rounded-full"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-base sm:text-lg font-extrabold tracking-[0.12em] text-[#133B63] uppercase">
              {dict.brandName}
            </span>
            <span className="text-[10px] font-bold tracking-[0.22em] text-[#155B9E] uppercase mt-0.5">
              {dict.brandSub}
            </span>
          </div>
        </a>

        {/* Center: Uppercase Tracked Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-xs font-semibold tracking-[0.12em] uppercase text-[#133B63]/85 hover:text-[#155B9E] transition-colors py-1.5 group"
            >
              {item.label}
              <span className="absolute bottom-0 inset-x-0 h-[2px] bg-[#E5A91A] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-start" />
            </a>
          ))}
        </nav>

        {/* Right: Language Toggle & Pill CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Link
            href={switchHref}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase text-[#133B63] border border-[#CBD9E8] bg-white hover:border-[#155B9E] hover:text-[#155B9E] transition-colors"
          >
            <Globe className="w-3.5 h-3.5 text-[#155B9E]" />
            <span>{dict.switchLang}</span>
          </Link>

          <MagneticButton strength={0.16}>
            <a
              href="#contact"
              className="btn-step inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#133B63] hover:bg-[#155B9E] text-white text-xs font-bold uppercase tracking-[0.12em] transition-colors shadow-xs"
            >
              <span>{dict.requestQuote}</span>
              <ArrowUpRight className="w-4 h-4 text-[#E5A91A] rtl:rotate-[-90deg]" />
            </a>
          </MagneticButton>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <Link
            href={switchHref}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold text-[#133B63] border border-[#CBD9E8] bg-white"
          >
            <Globe className="w-3.5 h-3.5 text-[#155B9E]" />
            <span>{dict.switchLang}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? dict.menuClose : dict.menuOpen}
            aria-expanded={mobileOpen}
            className="p-2 rounded-lg text-[#133B63] border border-[#CBD9E8] bg-white hover:border-[#155B9E] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-white border-b border-[#CBD9E8] overflow-hidden shadow-lg"
          >
            <div className="px-5 py-6 flex flex-col gap-1">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 px-2 text-sm font-semibold uppercase tracking-wider text-[#133B63] hover:text-[#155B9E] border-b border-[#EDF3F9] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-4 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#133B63] text-white text-xs font-bold uppercase tracking-wider"
              >
                <span>{dict.requestQuote}</span>
                <ArrowUpRight className="w-4 h-4 text-[#E5A91A] rtl:rotate-[-90deg]" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
