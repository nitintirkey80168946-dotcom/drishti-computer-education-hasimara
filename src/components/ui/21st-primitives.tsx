"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, Sparkles } from "lucide-react";

/**
 * Apple-style Clean Light Backdrop with subtle Cupertino White/Blue/Yellow/Green ambient glow
 */
export function AuroraGridBackground({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-white ${className}`}>
      <motion.div
        aria-hidden
        animate={{ opacity: [0.45, 0.7, 0.45], scale: [1, 1.06, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[420px] w-[780px] rounded-full bg-gradient-to-r from-[#0071E3]/10 via-[#FACC15]/15 to-[#16A34A]/10 blur-3xl"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/**
 * Apple-inspired Pill CTA Button with subtle specular shimmer
 */
export function ShimmerButton({
  children,
  onClick,
  className = "",
  variant = "blue",
  type = "button",
  disabled = false,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: "blue" | "green" | "yellow";
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}) {
  const variantStyles = {
    blue: "bg-[#0071E3] hover:bg-[#0077ED] text-white shadow-sm",
    green: "bg-[#16A34A] hover:bg-[#15803D] text-white shadow-sm",
    yellow: "bg-[#FACC15] hover:bg-[#EAB308] text-[#1D1D1F] font-semibold shadow-sm",
  }[variant];

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={{ scale: disabled ? 1 : 1.015 }}
      whileTap={{ scale: disabled ? 1 : 0.985 }}
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-medium tracking-[-0.01em] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${variantStyles} ${className}`}
    >
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent animate-shimmer-sweep" />
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </motion.button>
  );
}

/**
 * Apple-style Smooth Rounded Surface Card (#F5F5F7 / White) with subtle cursor sheen
 */
export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(0, 113, 227, 0.08)",
}: {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      opacity: 1,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPos((p) => ({ ...p, opacity: 0 }))}
      className={`relative overflow-hidden rounded-[28px] border border-black/[0.06] bg-[#F5F5F7] transition-all duration-300 hover:shadow-xl ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: pos.opacity,
          background: `radial-gradient(460px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 48%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * Apple-style Smooth Ease Reveal
 */
export function MotionReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.65, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Clean Apple-styled Horizontal Skill Ribbon
 */
export function InfiniteMarquee({
  items,
}: {
  items: { label: string; badge: string; color: string }[];
}) {
  const doubled = [...items, ...items];
  return (
    <div className="relative w-full overflow-hidden py-3">
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-20 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-20 bg-gradient-to-l from-white to-transparent" />
      <div className="flex w-max gap-3.5 animate-marquee">
        {doubled.map((item, idx) => (
          <div
            key={`${item.label}-${idx}`}
            className="flex items-center gap-2 rounded-full border border-black/[0.08] bg-[#F5F5F7] px-4 py-1.5"
          >
            <span className={`h-2 w-2 rounded-full ${item.color}`} />
            <span className="text-xs font-semibold tracking-[-0.01em] text-[#1D1D1F] whitespace-nowrap">
              {item.label}
            </span>
            <span className="text-[11px] text-[#6E6E73] whitespace-nowrap">
              {item.badge}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export interface ShowcaseSlide {
  id: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  highlights: string[];
  accentColor: "blue" | "yellow" | "green";
}

/**
 * Apple TV+ / Apple Product Gallery Style Auto-Sliding Showcase
 */
export function AutoSlidingShowcase({
  slides,
  intervalMs = 4500,
}: {
  slides: ShowcaseSlide[];
  intervalMs?: number;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [paused, slides.length, intervalMs]);

  const current = slides[index];

  const pillAccent = {
    blue: "bg-[#0071E3] text-white",
    yellow: "bg-[#FACC15] text-[#1D1D1F]",
    green: "bg-[#16A34A] text-white",
  }[current.accentColor];

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-[32px] bg-[#1D1D1F] text-white shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center min-h-[380px]">
          {/* Left Apple Copy */}
          <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 space-y-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                className="space-y-4"
              >
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-semibold tracking-wide ${pillAccent}`}
                >
                  <Sparkles className="h-3 w-3" />
                  {current.tag}
                </span>

                <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#F5F5F7] leading-tight">
                  {current.title}
                </h3>

                <p className="text-sm text-[#A1A1A6] leading-relaxed">
                  {current.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {current.highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-[#F5F5F7]"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Media Stage */}
          <div className="lg:col-span-7 relative h-72 sm:h-96 lg:h-[420px] w-full overflow-hidden bg-black">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.image + current.id}
                src={current.image}
                alt={current.title}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
                className="h-full w-full object-cover"
              />
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1D1D1F] via-transparent to-transparent lg:w-24" />
          </div>
        </div>
      </div>

      {/* Apple-style centered dot + play/pause bar */}
      <div className="flex items-center justify-center gap-3">
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() =>
            setIndex((prev) => (prev - 1 + slides.length) % slides.length)
          }
          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E8E8ED] transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 rounded-full bg-[#F5F5F7] px-3.5 py-2">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                i === index
                  ? "w-6 bg-[#1D1D1F]"
                  : "w-2 bg-[#86868B]/50 hover:bg-[#86868B]"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          aria-label={paused ? "Play slideshow" : "Pause slideshow"}
          onClick={() => setPaused((p) => !p)}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E8E8ED] transition-colors cursor-pointer"
        >
          {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
        </button>

        <button
          type="button"
          aria-label="Next slide"
          onClick={() => setIndex((prev) => (prev + 1) % slides.length)}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E8E8ED] transition-colors cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
