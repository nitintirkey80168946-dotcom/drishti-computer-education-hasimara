"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bell,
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
      className="flex flex-col h-full bg-white border border-black/[0.08]"
      spotlightColor={
        isComingSoon ? "rgba(250, 204, 21, 0.14)" : "rgba(0, 113, 227, 0.09)"
      }
    >
      <div className="flex flex-col h-full">
        {/* Clean Apple-style Top Copy */}
        <div className="p-7 sm:p-8 pb-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold ${
                isComingSoon
                  ? "bg-[#FACC15] text-[#1D1D1F]"
                  : "bg-[#0071E3]/10 text-[#0071E3]"
              }`}
            >
              <Sparkles className="h-3 w-3" />
              {isComingSoon ? "Coming Soon" : "New • Chapter-Wise"}
            </span>

            {!isComingSoon && (
              <div className="text-right">
                <span className="text-lg font-semibold text-[#1D1D1F]">
                  ₹{course.priceInr}
                </span>{" "}
                <span className="text-xs line-through text-[#86868B]">
                  ₹{course.originalPriceInr}
                </span>
              </div>
            )}
          </div>

          <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#1D1D1F]">
            {course.title}
          </h3>

          <p className="text-sm text-[#6E6E73] leading-relaxed">
            {course.description}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {course.modulesCovered.map((mod) => (
              <span
                key={mod}
                className="rounded-full bg-[#F5F5F7] px-3 py-1 text-xs font-medium text-[#1D1D1F]"
              >
                {mod}
              </span>
            ))}
          </div>
        </div>

        {/* Product Artwork Stage */}
        <div className="px-7 sm:px-8">
          <div className="overflow-hidden rounded-[20px] bg-[#F5F5F7] border border-black/[0.05]">
            <motion.img
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.45 }}
              src={course.image}
              alt={course.title}
              className="w-full aspect-[16/10] object-cover"
            />
          </div>
        </div>

        {/* Apple-style Bottom Action Bar */}
        <div className="p-7 sm:p-8 pt-5 mt-auto">
          {isComingSoon ? (
            waitlistDone ? (
              <div className="flex items-center justify-center gap-2 rounded-full bg-[#16A34A]/10 py-3 text-sm font-medium text-[#16A34A]">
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
                  className="flex-1 rounded-full border border-black/[0.15] bg-[#F5F5F7] px-4 py-2.5 text-sm focus:border-[#0071E3] focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#1D1D1F] px-5 py-2.5 text-sm font-medium text-white hover:bg-black cursor-pointer"
                >
                  Notify
                </button>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setWaitlistOpen(true)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] py-3 text-sm font-medium text-[#1D1D1F] transition-colors cursor-pointer"
              >
                <Bell className="h-4 w-4 text-[#EAB308]" />
                Notify me when available
              </button>
            )
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                href={`/courses/${course.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0071E3] hover:underline"
              >
                <PlayCircle className="h-4 w-4" />
                {enrolled ? "Open Classroom" : "Watch Free Intro"}
                <ChevronRight className="h-4 w-4" />
              </Link>

              {enrolled ? (
                <Link
                  href={`/courses/${course.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#15803D]"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Unlocked
                </Link>
              ) : (
                <ShimmerButton
                  variant="blue"
                  onClick={() => void startEnrollmentCheckout(course.id)}
                  className="py-2.5 px-5"
                >
                  <LockOpen className="h-3.5 w-3.5" />
                  Buy ₹{course.priceInr}
                </ShimmerButton>
              )}
            </div>
          )}
        </div>
      </div>
    </SpotlightCard>
  );
}
