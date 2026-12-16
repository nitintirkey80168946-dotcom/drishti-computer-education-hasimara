"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Lock,
  LockOpen,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { LessonChapter } from "@/data/courses";
import { ShimmerButton } from "@/components/ui/21st-primitives";

export function CourseVideoPlayer({
  chapter,
  locked,
  completed,
  onUnlockClick,
  onMarkComplete,
}: {
  chapter: LessonChapter;
  locked: boolean;
  completed: boolean;
  onUnlockClick: () => void;
  onMarkComplete: () => void;
}) {
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [speed, setSpeed] = useState<1 | 1.25 | 1.5>(1);
  const [voiceOn, setVoiceOn] = useState(false);
  const lastSpokenSlideRef = useRef<number>(-1);

  const total = chapter.durationSeconds;
  const slideCount = chapter.slides.length || 1;
  const slideIdx = Math.min(
    slideCount - 1,
    Math.floor((elapsed / total) * slideCount)
  );
  const currentSlide = chapter.slides[slideIdx];

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (!playing || locked) return;
    const id = setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 0.5 * speed;
        if (next >= total) {
          setPlaying(false);
          return total;
        }
        return next;
      });
    }, 500);
    return () => clearInterval(id);
  }, [playing, locked, speed, total]);

  useEffect(() => {
    if (!playing || !voiceOn || locked || !currentSlide) return;
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (lastSpokenSlideRef.current !== slideIdx) {
      lastSpokenSlideRef.current = slideIdx;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(currentSlide.narration);
      utter.rate = speed;
      utter.lang = "en-IN";
      window.speechSynthesis.speak(utter);
    }
  }, [playing, voiceOn, locked, slideIdx, currentSlide, speed]);

  useEffect(() => {
    if (!playing || !voiceOn) {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    }
  }, [playing, voiceOn]);

  const formatTime = (sec: number) => {
    const s = Math.floor(sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  };

  if (locked) {
    return (
      <div className="relative flex aspect-video w-full flex-col items-center justify-center overflow-hidden rounded-3xl bg-[#202124] p-6 text-center text-white shadow-xl">
        <div className="relative z-10 max-w-md space-y-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-[#FBBC04]">
            <Lock className="h-6 w-6" />
          </div>
          <span className="inline-block rounded-full bg-[#FBBC04] px-3 py-0.5 text-[11px] font-semibold text-[#202124]">
            Chapter {chapter.number} Locked
          </span>
          <h3 className="text-xl sm:text-2xl font-semibold">{chapter.title}</h3>
          <p className="text-xs sm:text-sm text-[#BDC1C6]">
            Only Chapter 1 (Introduction) is free. Sign in with Google (@me) and unlock
            all 7 chapters for a one-time fee of <strong className="text-white">₹499</strong>.
          </p>
          <ShimmerButton variant="blue" onClick={onUnlockClick}>
            <LockOpen className="h-4 w-4" />
            Unlock with Razorpay — ₹499
          </ShimmerButton>
        </div>
      </div>
    );
  }

  if (chapter.videoUrl) {
    return (
      <div className="overflow-hidden rounded-3xl bg-black shadow-xl">
        <video
          src={chapter.videoUrl}
          controls
          onEnded={() => {
            if (!completed) onMarkComplete();
          }}
          className="aspect-video w-full"
        />
      </div>
    );
  }

  const progressPct = Math.min(100, Math.round((elapsed / total) * 100));

  return (
    <div className="overflow-hidden rounded-3xl bg-[#202124] shadow-xl border border-[#DADCE0]">
      <div className="relative aspect-video w-full bg-gradient-to-br from-[#202124] via-[#17253D] to-[#132A1E] p-6 sm:p-10 flex flex-col justify-between text-white">
        <div className="flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#1A73E8] px-3 py-1 font-semibold">
              Chapter {chapter.number}
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1 text-[#E8EAED]">
              {chapter.moduleTag}
            </span>
            {chapter.isFree && (
              <span className="rounded-full bg-[#1E8E3E] px-3 py-1 font-semibold text-white">
                FREE INTRO
              </span>
            )}
          </div>
          <span className="hidden sm:inline text-[#BDC1C6]">
            Nitin Sir • Drishti Hasimara
          </span>
        </div>

        <div className="my-auto py-2">
          <AnimatePresence mode="wait">
            {currentSlide && (
              <motion.div
                key={`${chapter.id}-${slideIdx}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="max-w-2xl space-y-3"
              >
                <h3 className="text-xl sm:text-3xl font-semibold text-white leading-tight">
                  {currentSlide.heading}
                </h3>
                <ul className="space-y-2">
                  {currentSlide.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#E8EAED]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#FBBC04] shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {!playing && elapsed === 0 && (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="absolute inset-0 flex items-center justify-center bg-[#202124]/30 hover:bg-[#202124]/15 transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#202124] shadow-2xl hover:scale-105 transition-transform">
              <Play className="h-4 w-4 fill-[#1A73E8] text-[#1A73E8]" />
              Start Interactive Lesson
            </span>
          </button>
        )}

        <div className="flex items-center justify-between text-[11px] text-[#9AA0A6]">
          <span>
            Slide {slideIdx + 1} / {slideCount}
          </span>
          <span>Interactive Classroom</span>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-[#202124] px-5 py-3.5 text-white space-y-2.5 border-t border-white/10">
        <input
          type="range"
          min={0}
          max={total}
          step={0.5}
          value={elapsed}
          onChange={(e) => {
            lastSpokenSlideRef.current = -1;
            setElapsed(Number(e.target.value));
          }}
          aria-label="Seek timeline"
          className="w-full accent-[#1A73E8] cursor-pointer h-1.5"
        />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#202124] hover:bg-[#F8F9FA] transition-colors cursor-pointer"
              aria-label={playing ? "Pause" : "Play"}
            >
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => {
                setElapsed(0);
                setPlaying(true);
              }}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
              aria-label="Restart"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
            <span className="font-mono text-xs text-[#BDC1C6] ml-1">
              {formatTime(elapsed)} / {formatTime(total)} ({progressPct}%)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setVoiceOn((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium cursor-pointer ${
                voiceOn
                  ? "bg-[#1E8E3E] text-white"
                  : "bg-white/10 text-[#E8EAED] hover:bg-white/20"
              }`}
            >
              {voiceOn ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">Voice</span>
            </button>

            <button
              type="button"
              onClick={() =>
                setSpeed((s) => (s === 1 ? 1.25 : s === 1.25 ? 1.5 : 1))
              }
              className="rounded-full bg-white/10 px-3 py-1 font-mono text-xs text-[#E8EAED] hover:bg-white/20 cursor-pointer"
            >
              {speed}x
            </button>

            {completed ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#1E8E3E]/25 px-3 py-1 text-xs font-medium text-[#81C995]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Completed
              </span>
            ) : (
              <button
                type="button"
                onClick={onMarkComplete}
                className="inline-flex items-center gap-1 rounded-full bg-[#FBBC04] px-3.5 py-1 text-xs font-semibold text-[#202124] hover:bg-[#F9AB00] cursor-pointer"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Mark Complete
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
