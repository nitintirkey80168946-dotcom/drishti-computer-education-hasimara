"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { COURSES, SHOWCASE_SLIDES } from "@/data/courses";
import {
  AutoSlidingShowcase,
  MotionReveal,
} from "@/components/ui/21st-primitives";
import { CourseCard } from "@/components/CourseCard";

export default function CoursesPage() {
  const [filter, setFilter] = useState<"all" | "active" | "coming_soon">("all");

  const filteredCourses = COURSES.filter((c) => {
    if (filter === "all") return true;
    return c.status === filter;
  });

  return (
    <div className="min-h-screen bg-[#F5F5F7]">
      {/* Apple Store Header */}
      <section className="bg-white border-b border-black/[0.06] py-14 sm:py-20 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl space-y-3"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0071E3]">
              Drishti Store • Hasimara
            </p>
            <h1 className="text-4xl sm:text-6xl font-semibold tracking-[-0.03em] text-[#1D1D1F] leading-[1.08]">
              Store.{" "}
              <span className="text-[#6E6E73]">
                The best way to learn AI &amp; Office skills.
              </span>
            </h1>
            <p className="text-base sm:text-lg text-[#6E6E73]">
              Taught by <strong className="text-[#1D1D1F]">Nitin Sir (Nitin Tirkey)</strong>.
              Watch the Introduction chapter free, sign in with Google (@me), and unlock
              lifetime access for ₹499.
            </p>
          </motion.div>

          {/* Automated Sliding Pictures & Graphics */}
          <AutoSlidingShowcase slides={SHOWCASE_SLIDES} intervalMs={4000} />
        </div>
      </section>

      {/* Course Product Cards */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#1D1D1F]">
              All Courses
            </h2>
            <p className="text-sm text-[#6E6E73] mt-0.5">
              One-time Razorpay fee • Chapter-wise recorded HD • Verified certificate
            </p>
          </div>

          <div className="inline-flex items-center gap-1 rounded-full bg-white border border-black/[0.08] p-1 self-start">
            {[
              { id: "all", label: "All" },
              { id: "active", label: "Available" },
              { id: "coming_soon", label: "Coming Soon" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as "all" | "active" | "coming_soon")}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                  filter === tab.id
                    ? "bg-[#1D1D1F] text-white"
                    : "text-[#6E6E73] hover:text-[#1D1D1F]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredCourses.map((course, idx) => (
            <MotionReveal key={course.id} delay={idx * 0.08}>
              <CourseCard course={course} />
            </MotionReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
