"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  ShieldCheck,
  Cpu,
  Grid3X3,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Film,
  Layers,
} from "lucide-react";
import type { Dictionary } from "@/i18n";
import { asset } from "@/lib/asset";
import {
  MagneticButton,
  SvgCircuitOverlay,
} from "@/components/animations/MotionPrimitives";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection({ dict }: { dict: Dictionary["hero"] }) {
  const shouldReduceMotion = useReducedMotion();
  const [heroMode, setHeroMode] = useState<"video" | "explorer">("video");
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    dict.explorer.slides[0].nodes[0].id
  );
  const [showGrid, setShowGrid] = useState(true);
  const [paused, setPaused] = useState(false);

  // Video player state
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoProgress, setVideoProgress] = useState(0);

  const slides = dict.explorer.slides;
  const currentSlide = slides[activeSlideIdx] ?? slides[0];
  const activeNode =
    currentSlide.nodes.find((n) => n.id === selectedNodeId) ??
    currentSlide.nodes[0];

  // Auto-advance explorer slides when in explorer mode
  useEffect(() => {
    if (heroMode !== "explorer" || paused || shouldReduceMotion) return;
    const timer = setInterval(() => {
      setActiveSlideIdx((prev) => {
        const next = (prev + 1) % slides.length;
        setSelectedNodeId(slides[next].nodes[0].id);
        return next;
      });
    }, 6000);
    return () => clearInterval(timer);
  }, [heroMode, paused, shouldReduceMotion, slides]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    setVideoProgress((v.currentTime / v.duration) * 100);
  };

  const handleFullscreen = () => {
    const v = videoRef.current;
    if (!v) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      v.requestFullscreen?.().catch(() => {});
    }
  };

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 160, damping: 22 });
  const springY = useSpring(rotateY, { stiffness: 160, damping: 22 });

  const handleExplorerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(nx * 5);
    rotateX.set(-ny * 4);
  };

  const handleExplorerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const handleSlideChange = (idx: number) => {
    setActiveSlideIdx(idx);
    setSelectedNodeId(slides[idx].nodes[0].id);
  };

  const nextSlide = () =>
    handleSlideChange((activeSlideIdx + 1) % slides.length);
  const prevSlide = () =>
    handleSlideChange((activeSlideIdx - 1 + slides.length) % slides.length);

  return (
    <section
      id="hero"
      className="w-full lg:min-h-[calc(100vh-80px)] grid grid-cols-1 lg:grid-cols-12 border-b border-[#D6E2EE] bg-[#F7FAFD]"
    >
      {/* LEFT COLUMN: Background Image + Eye-Friendly Frosted Mist + Editorial Typography */}
      <div className="lg:col-span-6 relative flex flex-col justify-between px-5 sm:px-10 lg:px-14 xl:px-16 py-8 sm:py-12 lg:py-16 overflow-hidden">
        {/* Subtle Architectural Background Image */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src={asset("/images/industrial/power-transformer.jpg")}
            alt="High-voltage power transformer bushings background"
            className="w-full h-full object-cover object-center opacity-30 scale-105"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, rgba(247,250,253,0.92) 0%, rgba(247,250,253,0.85) 55%, rgba(235,242,249,0.92) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 my-auto max-w-xl">
          {/* Eyebrow Pill */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm border border-[#CBD9E8] text-[#155B9E] text-[10px] sm:text-[11px] tracking-[0.15em] uppercase px-3.5 py-1.5 rounded-md font-bold mb-6 shadow-2xs"
          >
            <span>{dict.eyebrow}</span>
          </motion.div>

          {/* 3-Line Masked Editorial Headline */}
          <h1 className="text-4xl sm:text-5xl xl:text-[58px] font-extrabold leading-[1.08] text-[#1B2A3D] mb-6">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={shouldReduceMotion ? false : { y: "110%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.72, delay: 0.08, ease: EASE }}
              >
                {dict.headlineLine1}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                className="block"
                initial={shouldReduceMotion ? false : { y: "110%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.72, delay: 0.2, ease: EASE }}
              >
                {dict.headlineLine2}{" "}
                <span className="text-[#155B9E] relative inline-block">
                  {dict.headlineAccent}
                  <motion.span
                    initial={shouldReduceMotion ? false : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.55, delay: 0.55, ease: EASE }}
                    className="absolute -bottom-1 inset-x-0 h-[3px] bg-[#E5A91A] origin-start"
                  />
                </span>
              </motion.span>
            </span>
          </h1>

          {/* Subheadline */}
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: EASE }}
            className="text-sm sm:text-base lg:text-lg leading-relaxed text-[#3E526A] max-w-lg mb-8"
          >
            {dict.subheadline}
          </motion.p>

          {/* Calm Royal-Azure Pill CTA Group */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.26, ease: EASE }}
            className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3"
          >
            <MagneticButton strength={0.18}>
              <a
                href="#contact"
                className="btn-step bg-[#155B9E] hover:bg-[#1D6FB8] text-white rounded-full px-7 py-3.5 text-xs tracking-[0.12em] uppercase font-bold flex items-center justify-center gap-2 shadow-sm group"
              >
                <span>{dict.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4 text-[#E5A91A] transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </a>
            </MagneticButton>

            <a
              href="#services"
              className="btn-step border border-[#155B9E] text-[#155B9E] bg-white/80 hover:bg-[#155B9E] hover:text-white rounded-full px-7 py-3.5 text-xs tracking-[0.12em] uppercase font-bold text-center transition-colors backdrop-blur-xs"
            >
              {dict.ctaSecondary}
            </a>

            <a
              href="#tams"
              className="btn-step border border-[#CBD9E8] bg-white/90 hover:border-[#155B9E] text-[#1B2A3D] rounded-full px-6 py-3.5 text-xs tracking-[0.12em] uppercase font-bold flex items-center justify-center gap-2 transition-colors backdrop-blur-xs"
            >
              <Cpu className="w-3.5 h-3.5 text-[#E5A91A]" />
              <span>{dict.ctaPlatform}</span>
            </a>
          </motion.div>
        </div>

        {/* Bottom Credential Strip */}
        <div className="relative z-10 pt-5 mt-6 sm:pt-8 sm:mt-8 border-t border-[#CBD9E8] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {dict.badges.map((badge) => (
              <div
                key={badge}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3E526A]"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#155B9E] shrink-0" />
                <span>{badge}</span>
              </div>
            ))}
          </div>

          <a
            href="#about"
            className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#155B9E] hover:text-[#1B2A3D] transition-colors"
          >
            <span>{dict.scrollLabel}</span>
            <ChevronDown className="w-4 h-4 text-[#E5A91A]" />
          </a>
        </div>
      </div>

      {/* RIGHT COLUMN: Cinematic Brand Film Showcase + 5-Slide Interactive Explorer */}
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="lg:col-span-6 bg-[#133B63] p-4 sm:p-6 lg:p-8 flex flex-col justify-between relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-industrial-grid opacity-45 pointer-events-none" />
        <SvgCircuitOverlay />

        {/* Top Showcase Mode Switcher Bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="inline-flex items-center bg-[#0F2E4F] p-1 rounded-full border border-white/15">
            <button
              type="button"
              onClick={() => setHeroMode("video")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                heroMode === "video"
                  ? "bg-[#E5A91A] text-[#133B63] shadow-xs"
                  : "text-white/80 hover:text-white"
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              <span>{dict.explorer.videoModeLabel}</span>
            </button>
            <button
              type="button"
              onClick={() => setHeroMode("explorer")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                heroMode === "explorer"
                  ? "bg-[#E5A91A] text-[#133B63] shadow-xs"
                  : "text-white/80 hover:text-white"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{dict.explorer.explorerModeLabel}</span>
            </button>
          </div>

          {heroMode === "explorer" ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => setShowGrid((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer ${
                  showGrid
                    ? "bg-[#1D6FB8] border-[#4A96D8] text-white"
                    : "bg-transparent border-white/20 text-[#EDF3F9]/75 hover:text-white"
                }`}
              >
                <Grid3X3 className="w-3 h-3 text-[#E5A91A]" />
                <span>{dict.explorer.toggleGrid}</span>
              </button>
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-wider text-[#EDF3F9]/85">
              <span className="w-2 h-2 rounded-full bg-[#E5A91A] animate-pulse" />
              <span>HD SHOWCASE</span>
            </div>
          )}
        </div>

        {/* Main Visual Frame: Cinematic Video OR 5-Slide Explorer */}
        <motion.div
          onMouseMove={handleExplorerMove}
          onMouseLeave={handleExplorerLeave}
          style={
            shouldReduceMotion
              ? undefined
              : { rotateX: springX, rotateY: springY, transformPerspective: 1200 }
          }
          className="relative z-10 flex-1 min-h-[300px] sm:min-h-[430px] rounded-2xl overflow-hidden border border-white/20 bg-[#0F2E4F] shadow-2xl group"
        >
          {/* Architectural Gold Corner Reticles */}
          <span className="pointer-events-none absolute top-3 start-3 z-30 w-4 h-4 border-t-2 border-s-2 border-[#E5A91A]/80" />
          <span className="pointer-events-none absolute top-3 end-3 z-30 w-4 h-4 border-t-2 border-e-2 border-[#E5A91A]/80" />

          {heroMode === "video" ? (
            <div className="relative w-full h-full min-h-[300px] sm:min-h-[430px]">
              <video
                ref={videoRef}
                src={asset("/videos/hero-showcase.mp4")}
                autoPlay
                muted={isMuted}
                loop
                playsInline
                onTimeUpdate={handleTimeUpdate}
                onClick={togglePlay}
                className="w-full h-full object-cover absolute inset-0 cursor-pointer"
              />

              {/* Subtle Royal-Azure Edge Vignette */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(19,59,99,0.22) 0%, rgba(19,59,99,0.02) 45%, rgba(19,59,99,0.85) 100%)",
                }}
              />

              {/* Bottom Glassmorphic Video Caption & Controls Bar */}
              <div className="absolute bottom-4 inset-x-4 z-20 space-y-3">
                <div className="bg-[#133B63]/85 backdrop-blur-xl border border-white/20 rounded-xl p-3.5 sm:p-4 flex items-center justify-between gap-4 shadow-xl">
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-bold text-white truncate">
                      {dict.explorer.videoTitle}
                    </p>
                    <p className="text-[11px] text-[#EDF3F9]/80 truncate mt-0.5">
                      {dict.explorer.videoSubtitle}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPlaying ? "Pause video" : "Play video"}
                      className="p-2 rounded-full bg-[#E5A91A] hover:bg-[#f0b932] text-[#133B63] transition-colors cursor-pointer"
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4 fill-current" />
                      ) : (
                        <Play className="w-4 h-4 fill-current" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? "Unmute video" : "Mute video"}
                      className="p-2 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 transition-colors cursor-pointer"
                    >
                      {isMuted ? (
                        <VolumeX className="w-4 h-4" />
                      ) : (
                        <Volume2 className="w-4 h-4" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleFullscreen}
                      aria-label="Fullscreen video"
                      className="p-2 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 transition-colors cursor-pointer"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Live Gold Video Progress Bar */}
                <div className="h-1 w-full bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#E5A91A] transition-all duration-150"
                    style={{ width: `${videoProgress}%` }}
                  />
                </div>
              </div>
            </div>
          ) : (
            <>
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentSlide.id}
                  src={asset(currentSlide.image)}
                  alt={currentSlide.title}
                  initial={{ opacity: 0.35, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.35 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="w-full h-full object-cover absolute inset-0"
                />
              </AnimatePresence>

              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(19,59,99,0.28) 0%, rgba(19,59,99,0.08) 45%, rgba(19,59,99,0.85) 100%)",
                }}
              />

              {showGrid && (
                <div className="absolute inset-0 bg-industrial-grid pointer-events-none opacity-60" />
              )}

              <div className="absolute top-4 start-4 z-10 flex items-center gap-2 bg-[#133B63]/85 backdrop-blur-md text-white px-3.5 py-1.5 rounded-full text-[10px] font-bold tracking-wider uppercase border border-white/20">
                <span className="text-[#E5A91A]">{currentSlide.voltage}</span>
                <span className="text-white/40">·</span>
                <span>{currentSlide.location}</span>
              </div>

              {currentSlide.nodes.map((node) => {
                const isSelected = node.id === activeNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    aria-label={node.title}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group cursor-pointer focus:outline-none"
                  >
                    <span
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border transition-all shadow-lg ${
                        isSelected
                          ? "bg-[#E5A91A] text-[#1B2A3D] border-white scale-105"
                          : "bg-[#133B63]/90 text-white border-[#4A96D8] hover:border-[#E5A91A]"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isSelected
                            ? "bg-[#1B2A3D]"
                            : "bg-[#E5A91A] animate-pulse"
                        }`}
                      />
                      <span>{node.code}</span>
                    </span>
                  </button>
                );
              })}

              <div className="absolute bottom-4 inset-x-4 z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="bg-[#133B63]/90 backdrop-blur-xl border border-white/20 rounded-xl p-4 max-w-md shadow-xl">
                  <div className="flex items-center justify-between gap-3 mb-1">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#E5A91A]">
                      {activeNode.code} · {activeNode.standard}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base font-bold text-white">
                    {activeNode.title}
                  </p>
                  <p className="text-xs text-[#EDF3F9]/85 mt-0.5 leading-relaxed">
                    {activeNode.spec}
                  </p>
                </div>

                <span className="hidden xl:inline-block text-[10px] text-white/80 bg-[#133B63]/75 px-3 py-1.5 rounded-full border border-white/15">
                  {dict.explorer.inspectHint}
                </span>
              </div>
            </>
          )}
        </motion.div>

        {/* Bottom 5-Slide Quick Selector Pills */}
        <div className="relative z-10 mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {slides.map((slide, idx) => {
            const active = heroMode === "explorer" && idx === activeSlideIdx;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => {
                  setHeroMode("explorer");
                  handleSlideChange(idx);
                }}
                className={`text-start p-2.5 rounded-xl border transition-all cursor-pointer ${
                  active
                    ? "bg-[#1D6FB8] border-[#E5A91A] text-white shadow-md"
                    : "bg-[#174675]/75 border-white/15 text-[#EDF3F9]/75 hover:border-white/35 hover:text-white"
                }`}
              >
                <div className="text-[9px] font-bold tracking-widest uppercase text-[#E5A91A] truncate">
                  {slide.tag}
                </div>
                <div className="text-[11px] font-semibold truncate mt-0.5">
                  {slide.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
