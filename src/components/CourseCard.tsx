"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bell,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  LockOpen,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import type { CourseItem } from "@/data/courses";
import { useAuth } from "@/context/AuthContext";
import { ShimmerButton, SpotlightCard } from "@/components/ui/21st-primitives";

export function CourseCard({ course }: { course: CourseItem }) {
  const { isEnrolledIn, startEnrollmentCheckout, showToast } = useAuth();
  const enrolled = isEnrolledIn(course.id);

  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [waitlistDone, setWaitlistDone] = useState(false);

  const handleWaitlist = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/waitlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: waitlistEmail, courseId: course.id }),
    });
    if (res.ok) {
      setWaitlistDone(true);
      showToast("Added to AI for Business priority waitlist!");
    } else {
      const data = (await res.json()) as { error?: string };
      showToast(data.error || "Failed to join waitlist.");
    }
  };

  const isComingSoon = course.status === "coming_soon";

  return (
    <SpotlightCard
      className="flex flex-col h-full bg-white"
      spotlightColor={
        isComingSoon ? "rgba(251, 188, 4, 0.14)" : "rgba(26, 115, 232, 0.1)"
      }
    >
      <div className="flex flex-col h-full">
        {/* Clean, Uncovered Course Artwork */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F8F9FA] border-b border-[#E8EAED]">
          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
            className="relative h-full w-full"
          >
            <Image
              src={course.image}
              alt={course.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              unoptimized={course.image.endsWith(".svg")}
            />
          </motion.div>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col justify-between p-6 sm:p-7 space-y-5">
          <div className="space-y-3">
            {/* Status Badge + Price Row (Below image, never covering artwork) */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold ${
                  isComingSoon
                    ? "bg-[#FEF7E0] text-[#B06000] border border-[#FEEFC3]"
                    : "bg-[#E8F0FE] text-[#1A73E8] border border-[#D2E3FC]"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                {course.badge}
              </span>

              {!isComingSoon && (
                <div className="inline-flex items-baseline gap-1.5 rounded-full bg-[#E6F4EA] border border-[#CEEAD6] px-3.5 py-1">
                  <span className="text-base font-semibold text-[#1E8E3E]">
                    ₹{course.priceInr}
                  </span>
                  <span className="text-xs line-through text-[#5F6368]">
                    ₹{course.originalPriceInr}
                  </span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between text-xs font-medium text-[#5F6368]">
              <span className="inline-flex items-center gap-1.5 text-[#1A73E8]">
                <BookOpen className="h-3.5 w-3.5" />
                {course.durationLabel}
              </span>
              <span>Interactive Lessons</span>
            </div>

            <h3 className="text-2xl font-semibold tracking-[-0.02em] text-[#202124]">
              {course.title}
            </h3>

            <p className="text-sm text-[#5F6368] leading-relaxed">
              {course.description}
            </p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {course.modulesCovered.map((mod) => (
                <span
                  key={mod}
                  className="rounded-full border border-[#DADCE0] bg-[#F8F9FA] px-3 py-1 text-xs font-medium text-[#202124]"
                >
                  {mod}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-[#E8EAED]">
            {isComingSoon ? (
              waitlistDone ? (
                <div className="flex items-center justify-center gap-2 rounded-full bg-[#E6F4EA] border border-[#CEEAD6] py-3 text-sm font-medium text-[#1E8E3E]">
                  <CheckCircle2 className="h-4 w-4" />
                  Waitlist Confirmed
                </div>
              ) : waitlistOpen ? (
                <form onSubmit={handleWaitlist} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={waitlistEmail}
                    onChange={(e) => setWaitlistEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 rounded-full border border-[#DADCE0] bg-[#F8F9FA] px-4 py-2.5 text-sm focus:border-[#1A73E8] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-[#FBBC04] hover:bg-[#F9AB00] px-5 py-2.5 text-sm font-semibold text-[#202124] cursor-pointer"
                  >
                    Notify
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setWaitlistOpen(true)}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-[#FEEFC3] bg-[#FEF7E0] hover:bg-[#FEEFC3]/80 py-3 text-sm font-medium text-[#202124] transition-colors cursor-pointer"
                >
                  <Bell className="h-4 w-4 text-[#B06000]" />
                  Coming Soon — Notify Me
                </button>
              )
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={`/courses/${course.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DADCE0] bg-white hover:bg-[#F8F9FA] px-4 py-2.5 text-sm font-medium text-[#1A73E8] transition-colors"
                >
                  <PlayCircle className="h-4 w-4" />
                  {enrolled ? "Open Classroom" : "Free Intro Lesson"}
                  <ChevronRight className="h-4 w-4" />
                </Link>

                {enrolled ? (
                  <Link
                    href={`/courses/${course.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#1E8E3E] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#188038]"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Unlocked ✓
                  </Link>
                ) : (
                  <ShimmerButton
                    variant="green"
                    onClick={() => void startEnrollmentCheckout(course.id)}
                    className="py-2.5 px-5"
                  >
                    <LockOpen className="h-4 w-4" />
                    Unlock @ ₹{course.priceInr}
                  </ShimmerButton>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
