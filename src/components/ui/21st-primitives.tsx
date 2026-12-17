"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, Sparkles } from "lucide-react";

/**
 * Google Product Material You Backdrop with subtle animated Blue, Yellow & Green ambient glow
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
      <div className="pointer-events-none absolute inset-0 bg-google-dots opacity-65" />
      <motion.div
        aria-hidden
        animate={{
          opacity: [0.45, 0.78, 0.45],
          scale: [1, 1.06, 1],
          x: [0, 24, -18, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-36 left-1/2 -translate-x-1/2 h-[420px] w-[820px] rounded-full bg-gradient-to-r from-[#1A73E8]/14 via-[#FBBC04]/20 to-[#1E8E3E]/14 blur-3xl"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/**
 * Google Material 3 Expressive Pill CTA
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
    blue: "bg-[#1A73E8] hover:bg-[#1765CC] text-white shadow-md shadow-[#1A73E8]/25",
    green: "bg-[#1E8E3E] hover:bg-[#188038] text-white shadow-md shadow-[#1E8E3E]/25",
    yellow: "bg-[#FBBC04] hover:bg-[#F9AB00] text-[#202124] font-semibold shadow-md shadow-[#FBBC04]/30",
  }[variant];

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={{ scale: disabled ? 1 : 1.02, y: disabled ? 0 : -1 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-medium tracking-[0.01em] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${variantStyles} ${className}`}
    >
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer-sweep" />
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </motion.button>
  );
}

/**
 * Google Material 3 Elevated Surface Card with smooth hover lift & radial sheen
 */
export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(26, 115, 232, 0.08)",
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
    <motion.div
      ref={cardRef}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPos((p) => ({ ...p, opacity: 0 }))}
      className={`relative overflow-hidden rounded-[28px] border border-[#DADCE0] bg-white shadow-xs transition-shadow duration-300 hover:shadow-xl hover:border-[#1A73E8]/35 ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: pos.opacity,
          background: `radial-gradient(440px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 48%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

/**
 * Material Motion Scroll Reveal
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
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={{ duration: 0.5, delay, ease: [0.2, 0, 0, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Google-style Assistive Skill Chips Ribbon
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
      <div className="flex w-max gap-3 animate-marquee">
        {doubled.map((item, idx) => (
          <div
            key={`${item.label}-${idx}`}
            className="flex items-center gap-2 rounded-full border border-[#DADCE0] bg-[#F8F9FA] px-4 py-1.5"
          >
            <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
            <span className="text-xs font-medium text-[#202124] whitespace-nowrap">
              {item.label}
            </span>
            <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-[#5F6368] border border-[#E8EAED] whitespace-nowrap">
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
 * Google Product Style Auto-Sliding Feature Showcase with Clean Uncovered Artwork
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

  const tonalSurface = {
    blue: "bg-[#E8F0FE] border-[#D2E3FC]",
    yellow: "bg-[#FEF7E0] border-[#FEEFC3]",
    green: "bg-[#E6F4EA] border-[#CEEAD6]",
  }[current.accentColor];

  const tonalBadge = {
    blue: "bg-[#1A73E8] text-white",
    yellow: "bg-[#FBBC04] text-[#202124]",
    green: "bg-[#1E8E3E] text-white",
  }[current.accentColor];

  return (
    <div className="space-y-4">
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className={`relative overflow-hidden rounded-[32px] border transition-colors duration-500 ${tonalSurface} shadow-sm`}
      >
        {/* Animated Slide Timer Progress Line */}
        {!paused && (
          <motion.div
            key={`bar-${index}`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: intervalMs / 1000, ease: "linear" }}
            className="h-1 origin-left bg-[#1A73E8]/70"
          />
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 items-center min-h-[380px]">
          <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 space-y-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.35 }}
                className="space-y-4"
              >
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold ${tonalBadge}`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {current.tag}
                </span>

                <h3 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#202124] leading-tight">
                  {current.title}
                </h3>

                <p className="text-sm text-[#5F6368] leading-relaxed">
                  {current.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {current.highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-full bg-white border border-[#DADCE0] px-3 py-1 text-xs font-medium text-[#202124]"
                    >
                      ✓ {h}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-7 p-4 sm:p-6 lg:p-8">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#DADCE0] bg-white shadow-md">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.image + current.id}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45 }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={current.image}
                    alt={current.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover object-top"
                    unoptimized={current.image.endsWith(".svg")}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Material 3 Controls */}
      <div className="flex items-center justify-center gap-2.5">
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() =>
            setIndex((prev) => (prev - 1 + slides.length) % slides.length)
          }
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DADCE0] bg-white text-[#202124] hover:bg-[#F8F9FA] transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-4 py-2">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                i === index
                  ? "w-7 bg-[#1A73E8]"
                  : "w-2 bg-[#DADCE0] hover:bg-[#9AA0A6]"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          aria-label={paused ? "Play slideshow" : "Pause slideshow"}
          onClick={() => setPaused((p) => !p)}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DADCE0] bg-white text-[#202124] hover:bg-[#F8F9FA] transition-colors cursor-pointer"
        >
          {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
        </button>

        <button
          type="button"
          aria-label="Next slide"
          onClick={() => setIndex((prev) => (prev + 1) % slides.length)}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DADCE0] bg-white text-[#202124] hover:bg-[#F8F9FA] transition-colors cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
