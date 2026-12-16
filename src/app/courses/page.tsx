"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Sparkles } from "lucide-react";
import { COURSES, SHOWCASE_SLIDES } from "@/data/courses";
import {
  AuroraGridBackground,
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
    <div className="min-h-screen bg-[#F8F9FA]">
      <AuroraGridBackground className="border-b border-[#E8EAED] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto space-y-3"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F0FE] px-3.5 py-1 text-xs font-semibold text-[#1A73E8]">
              <BookOpen className="h-3.5 w-3.5" />
              Course Catalog • Drishti Computer Education Hasimara
            </span>
            <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#202124]">
              Choose Your Chapter-Wise Course
            </h1>
            <p className="text-sm sm:text-base text-[#5F6368]">
              Taught by <strong className="text-[#202124]">Nitin Sir (Nitin Tirkey)</strong>.
              Start the Introduction chapter free, sign in with Google (@me), and unlock
              lifetime access via Razorpay for ₹499.
            </p>
          </motion.div>

          <AutoSlidingShowcase slides={SHOWCASE_SLIDES} intervalMs={4000} />
        </div>
      </AuroraGridBackground>

      {/* Course Product Cards */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#202124] flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[#FBBC04]" />
              Select a Course
            </h2>
            <p className="text-xs sm:text-sm text-[#5F6368] mt-0.5">
              One-time Razorpay fee • Chapter-wise lessons &amp; PDFs • 15-MCQ Certificate
            </p>
          </div>

          {/* Google Material 3 Animated Segmented Tabs */}
          <div className="inline-flex items-center gap-1 rounded-full border border-[#DADCE0] bg-white p-1 self-start">
            {[
              { id: "all", label: "All (2)" },
              { id: "active", label: "Available Now" },
              { id: "coming_soon", label: "Coming Soon" },
            ].map((tab) => {
              const isSelected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id as "all" | "active" | "coming_soon")}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    isSelected ? "text-white" : "text-[#5F6368] hover:text-[#202124]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="courseFilterPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#1A73E8]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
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
