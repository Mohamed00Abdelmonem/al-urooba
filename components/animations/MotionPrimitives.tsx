"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useAnimationFrame,
  useMotionValue,
  useMotionTemplate,
  MotionConfig,
} from "framer-motion";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

const INDUSTRIAL_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Top-edge precision scroll progress bar (Awwwards Scroll Animation)
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) return null;

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 inset-x-0 h-[3px] bg-[#E5A91A] origin-left z-[60] pointer-events-none"
    />
  );
}

/**
 * Architectural page entrance wipe (Awwwards Page Transition)
 */
export function PageEntranceCurtain() {
  const shouldReduceMotion = useReducedMotion();
  const [done, setDone] = useState(false);

  if (shouldReduceMotion || done) return null;

  return (
    <motion.div
      initial={{ scaleY: 1 }}
      animate={{ scaleY: 0 }}
      transition={{ duration: 0.55, ease: INDUSTRIAL_EASE }}
      onAnimationComplete={() => setDone(true)}
      className="fixed inset-0 bg-[#133B63] origin-top z-[70] pointer-events-none flex items-center justify-center"
    >
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="w-12 h-[2px] bg-[#E5A91A]"
      />
    </motion.div>
  );
}

/**
 * Masked line-by-line text reveal (Awwwards Text & Hero Animation)
 */
export function MaskedTextReveal({
  text,
  className = "",
  delay = 0,
  as = "h1",
}: {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "p" | "span";
}) {
  const shouldReduceMotion = useReducedMotion();
  const Tag = as;

  if (shouldReduceMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  // Split into sentences or natural phrases by period for dramatic editorial pacing
  const segments = text.includes(".")
    ? text
        .split(".")
        .map((s) => s.trim())
        .filter(Boolean)
        .map((s) => `${s}.`)
    : [text];

  return (
    <Tag className={className}>
      {segments.map((segment, idx) => (
        <span key={idx} className="block overflow-hidden pb-1">
          <motion.span
            className="block"
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 0.75,
              delay: delay + idx * 0.12,
              ease: INDUSTRIAL_EASE,
            }}
          >
            {segment}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/**
 * Magnetic CTA wrapper (Awwwards Mouse & Hover Effect)
 */
export function MagneticButton({
  children,
  className = "",
  strength = 0.22,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20 });
  const springY = useSpring(y, { stiffness: 260, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={shouldReduceMotion ? undefined : { x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Cursor-tracking industrial spotlight card (Awwwards Hover & Mouse Effect)
 */
export function SpotlightCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const shouldReduceMotion = useReducedMotion();

  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgba(229, 169, 26, 0.14), transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`relative group overflow-hidden ${className}`}
    >
      {!shouldReduceMotion && (
        <motion.div
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * Animated SVG electrical busbar / schematic overlay (Awwwards SVG Animation)
 */
export function SvgCircuitOverlay() {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) return null;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 600"
      fill="none"
      className="absolute inset-0 w-full h-full pointer-events-none opacity-35 z-[1]"
      preserveAspectRatio="xMidYMid slice"
    >
      <motion.path
        d="M 820 0 L 820 180 L 940 300 L 1200 300"
        stroke="#F28C28"
        strokeWidth="1.2"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.7 }}
        transition={{ duration: 1.8, delay: 0.3, ease: INDUSTRIAL_EASE }}
      />
      <motion.path
        d="M 960 0 L 960 120 L 1060 220 L 1200 220"
        stroke="#FFFFFF"
        strokeOpacity="0.35"
        strokeWidth="1"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.6, delay: 0.5, ease: INDUSTRIAL_EASE }}
      />
      <motion.path
        d="M 740 600 L 740 440 L 880 340 L 1200 340"
        stroke="#FFFFFF"
        strokeOpacity="0.25"
        strokeWidth="1"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.9, delay: 0.6, ease: INDUSTRIAL_EASE }}
      />
      <motion.circle
        cx="940"
        cy="300"
        r="4"
        fill="#F28C28"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 1.3, 1], opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.5 }}
      />
      <motion.circle
        cx="1060"
        cy="220"
        r="3"
        fill="#FFFFFF"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.6 }}
        transition={{ duration: 0.5, delay: 1.7 }}
      />
    </svg>
  );
}

/**
 * Scroll-Velocity Technical Marquee (Awwwards Scroll & Text Animation)
 */
export function ScrollVelocityMarquee({
  items,
  baseVelocity = -18,
}: {
  items: string[];
  baseVelocity?: number;
}) {
  const shouldReduceMotion = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 3], {
    clamp: false,
  });

  useAnimationFrame((_, delta) => {
    if (shouldReduceMotion) return;
    const moveBy =
      (baseVelocity * (delta / 1000)) * (1 + Math.abs(velocityFactor.get()) * 0.35);
    let next = baseX.get() + moveBy;
    if (next <= -50) next = 0;
    if (next > 0) next = -50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <div
      dir="ltr"
      className="w-full overflow-hidden bg-[#133B63] border-y border-[#1A3554] py-3.5 select-none"
    >
      <motion.div
        style={shouldReduceMotion ? undefined : { x }}
        className="flex whitespace-nowrap will-change-transform"
      >
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {items.map((item, idx) => (
              <span
                key={`${dup}-${idx}`}
                className="inline-flex items-center gap-6 px-6 text-[11px] font-bold tracking-[0.22em] uppercase text-[#EDF3F9]/85"
              >
                <span>{item}</span>
                <span className="w-1.5 h-1.5 rotate-45 bg-[#E5A91A] shrink-0" />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/**
 * Scroll-Linked Image Parallax Scale Frame (Awwwards Scroll Animation)
 */
export function ScrollScaleFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.02, 1]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        style={shouldReduceMotion ? undefined : { scale }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Animated SVG Power Busbar Trace Divider (Awwwards SVG Animation)
 */
export function SvgPowerTraceDivider() {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className="h-px w-full bg-[#CBD9E8]" />;
  }

  return (
    <div className="w-full overflow-hidden py-1 bg-[#133B63]">
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 24"
        fill="none"
        className="w-full h-6"
        preserveAspectRatio="none"
      >
      <motion.path
        d="M 0 12 L 520 12 L 540 4 L 580 20 L 600 12 L 1440 12"
        stroke="#E5A91A"
        strokeWidth="1.5"
        strokeOpacity="0.65"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.4, ease: INDUSTRIAL_EASE }}
      />
      </svg>
    </div>
  );
}

/**
 * 3D Perspective Tilt Card with Specular Sheen (Awwwards 3D & Hover Animation)
 */
export function Tilt3DCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const springX = useSpring(rotateX, { stiffness: 200, damping: 24 });
  const springY = useSpring(rotateY, { stiffness: 200, damping: 24 });
  const glare = useMotionTemplate`radial-gradient(260px circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.16), transparent 70%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateY.set((px - 0.5) * 6);
    rotateX.set(-(py - 0.5) * 6);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={
        shouldReduceMotion
          ? undefined
          : {
              rotateX: springX,
              rotateY: springY,
              transformPerspective: 1000,
            }
      }
      className={`relative group ${className}`}
    >
      {!shouldReduceMotion && (
        <motion.div
          style={{ background: glare }}
          className="pointer-events-none absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
        />
      )}
      {children}
    </motion.div>
  );
}

/**
 * Scroll-Linked Vertical Parallax Wrapper (Awwwards Scroll Animation)
 */
export function ParallaxFloat({
  children,
  className = "",
  offset = 18,
}: {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <motion.div
      ref={ref}
      style={shouldReduceMotion ? undefined : { y }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Ambient Drifting Background Glow Orbs (Awwwards Background Animation)
 */
export function BackgroundAmbientGlow() {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      <motion.div
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -30, 20, 0],
          scale: [1, 1.08, 0.95, 1],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-24 -start-24 w-[420px] h-[420px] rounded-full bg-[#1D6FB8]/25 blur-[110px]"
      />
      <motion.div
        animate={{
          x: [0, -35, 25, 0],
          y: [0, 35, -20, 0],
          scale: [1, 0.94, 1.06, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-24 -end-24 w-[380px] h-[380px] rounded-full bg-[#E5A91A]/12 blur-[110px]"
      />
    </div>
  );
}

/**
 * Animated SVG Power Frequency Bars (Awwwards SVG Animation)
 */
export function SvgWaveformIndicator() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="inline-flex items-end gap-[3px] h-3.5" aria-hidden="true">
      {[0, 1, 2, 3].map((bar) => (
        <motion.span
          key={bar}
          animate={
            shouldReduceMotion
              ? undefined
              : { scaleY: [0.35, 1, 0.45, 0.9, 0.35] }
          }
          transition={{
            duration: 1.2 + bar * 0.22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ originY: 1 }}
          className="w-[2.5px] h-full bg-[#E5A91A] rounded-full"
        />
      ))}
    </div>
  );
}

interface RevealSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function RevealSection({
  children,
  className = "",
  delay = 0,
}: RevealSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.92, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.02 }}
      transition={{ duration: 0.55, delay, ease: INDUSTRIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ImageRevealMaskProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function ImageRevealMask({
  children,
  className = "",
  delay = 0.05,
}: ImageRevealMaskProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.9, scale: 1.03 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.65, delay, ease: INDUSTRIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}

export function StaggerGroup({
  children,
  className = "",
  staggerDelay = 0.08,
}: StaggerGroupProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.02 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0.92, y: 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: INDUSTRIAL_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  decimals?: number;
}

export function AnimatedCounter({
  value,
  suffix = "",
  decimals = 0,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState<string>(() =>
    decimals > 0
      ? value.toFixed(decimals)
      : Math.round(value).toLocaleString("en-US")
  );

  useEffect(() => {
    if (!inView || shouldReduceMotion) {
      return;
    }

    const duration = 1400;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = value * eased;
      setDisplay(
        decimals > 0
          ? current.toFixed(decimals)
          : Math.round(current).toLocaleString("en-US")
      );
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value, decimals, shouldReduceMotion]);

  return (
    <span ref={ref} dir="ltr" className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}
