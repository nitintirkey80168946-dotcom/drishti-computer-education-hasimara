"use client";

import React, { useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  ChevronRight,
  Clock,
  Lock,
  LockOpen,
  PlayCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { BRAND_INFO, COURSES } from "@/data/courses";
import { useAuth } from "@/context/AuthContext";
import { CourseVideoPlayer } from "@/components/CourseVideoPlayer";
import { ShimmerButton } from "@/components/ui/21st-primitives";

export function CourseClassroomClient({ slug }: { slug: string }) {
  const course = COURSES.find((c) => c.slug === slug);

  if (!course) {
    notFound();
  }

  const {
    user,
    isEnrolledIn,
    completedChapters,
    startEnrollmentCheckout,
    markChapterDone,
    completeAllChapters,
    openAuthModal,
  } = useAuth();

  const enrolled = isEnrolledIn(course.id);
  const [activeChapterId, setActiveChapterId] = useState(
    course.chapters[0]?.id || ""
  );

  if (course.status === "coming_soon") {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center space-y-6">
        <span className="inline-block rounded-full bg-[#FACC15] px-4 py-1 text-xs font-bold text-[#1D1D1F]">
          Coming Soon
        </span>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#1D1D1F]">
          {course.title}
        </h1>
        <p className="text-[#6E6E73] text-base sm:text-lg max-w-xl mx-auto">
          {course.description}
        </p>
        <Link
          href="/courses"
          className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] px-6 py-3 text-sm font-medium text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Store
        </Link>
      </div>
    );
  }

  const activeChapter =
    course.chapters.find((c) => c.id === activeChapterId) || course.chapters[0];
  const isChapterLocked = !activeChapter.isFree && !enrolled;
  const isChapterDone = completedChapters.includes(activeChapter.id);
  const completedCount = course.chapters.filter((ch) =>
    completedChapters.includes(ch.id)
  ).length;
  const allCompleted = completedCount === course.chapters.length;
  const progressPct = Math.round((completedCount / course.chapters.length) * 100);

  return (
    <div className="min-h-screen bg-[#F5F5F7]">
      {/* Apple-style Classroom Header */}
      <div className="border-b border-black/[0.06] bg-white">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row sm:items-center justify-between gap-4 px-4 py-5 sm:px-6">
          <div className="space-y-1">
            <Link
              href="/courses"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#0071E3] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Store
            </Link>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#1D1D1F]">
              {course.title}
            </h1>
            <p className="text-xs text-[#6E6E73]">
              Taught by <strong className="text-[#1D1D1F]">{course.instructor}</strong> •{" "}
              {BRAND_INFO.name}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {enrolled ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A]/10 border border-[#16A34A]/20 px-4 py-2 text-xs font-semibold text-[#16A34A]">
                <CheckCircle2 className="h-4 w-4" />
                Pro Access Unlocked (₹499)
              </span>
            ) : (
              <ShimmerButton
                variant="blue"
                onClick={() => void startEnrollmentCheckout(course.id)}
                className="py-2.5 px-5"
              >
                <LockOpen className="h-4 w-4" />
                Unlock Full Course — ₹499
              </ShimmerButton>
            )}
          </div>
        </div>
      </div>

      {/* Main Classroom Grid */}
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          {/* Left: Video Stage & Lesson Notes */}
          <div className="lg:col-span-8 space-y-6">
            <CourseVideoPlayer
              key={activeChapter.id}
              chapter={activeChapter}
              locked={isChapterLocked}
              completed={isChapterDone}
              onUnlockClick={() => void startEnrollmentCheckout(course.id)}
              onMarkComplete={() => void markChapterDone(course.id, activeChapter.id)}
            />

            {/* Active Chapter Summary */}
            <div className="rounded-[24px] border border-black/[0.06] bg-white p-6 sm:p-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#0071E3]/10 px-3 py-1 text-xs font-semibold text-[#0071E3]">
                  Chapter {activeChapter.number} • {activeChapter.moduleTag}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-[#6E6E73]">
                  <Clock className="h-3.5 w-3.5" />
                  {activeChapter.duration}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#1D1D1F]">
                {activeChapter.title}
              </h2>
              <p className="text-sm text-[#6E6E73] leading-relaxed">
                {activeChapter.summary}
              </p>

              <div className="pt-3 border-t border-black/[0.06]">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#86868B] mb-3">
                  Key Takeaways
                </h3>
                <ul className="space-y-2">
                  {activeChapter.keyTopics.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-2.5 text-sm text-[#1D1D1F]"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0 mt-0.5" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Certification Banner */}
            <div className="rounded-[24px] border border-black/[0.06] bg-white p-6 sm:p-7">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#16A34A]">
                    <Award className="h-4 w-4 text-[#EAB308]" />
                    Final Certification &amp; 15-MCQ Exam
                  </div>
                  <h3 className="text-lg font-semibold text-[#1D1D1F]">
                    {allCompleted
                      ? "All 7 Chapters Completed. Claim Your Certificate."
                      : `Complete All Chapters (${completedCount}/${course.chapters.length})`}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6E6E73]">
                    Enter Full Name, Father&apos;s Name, Aadhar No, WhatsApp &amp; Email,
                    pass the 15-MCQ exam, and receive your certificate via WhatsApp &amp;
                    Email.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  {enrolled && !allCompleted && (
                    <button
                      type="button"
                      onClick={() => void completeAllChapters(course.id)}
                      className="rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] px-4 py-2.5 text-xs font-medium text-[#1D1D1F] cursor-pointer"
                    >
                      Mark All Done
                    </button>
                  )}

                  {allCompleted ? (
                    <Link href="/certificate">
                      <ShimmerButton variant="green">
                        Start 15-MCQ Exam
                        <ChevronRight className="h-4 w-4" />
                      </ShimmerButton>
                    </Link>
                  ) : (
                    <Link
                      href="/certificate"
                      className="inline-flex items-center gap-1 rounded-full border border-black/[0.1] px-4 py-2.5 text-xs font-medium text-[#1D1D1F] hover:bg-[#F5F5F7]"
                    >
                      Exam Portal
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Chapter-Wise Playlist */}
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-[24px] border border-black/[0.06] bg-white p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-[#1D1D1F]">
                  Chapters
                </h3>
                <span className="rounded-full bg-[#F5F5F7] px-3 py-1 text-xs font-semibold text-[#1D1D1F]">
                  {completedCount}/{course.chapters.length}
                </span>
              </div>

              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E8E8ED]">
                <div
                  className="h-full rounded-full bg-[#16A34A] transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              {!user && (
                <button
                  type="button"
                  onClick={() => openAuthModal(course.id)}
                  className="w-full rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] py-2.5 px-3 text-xs font-medium text-[#0071E3] cursor-pointer"
                >
                  Sign in with Google (@me) to save progress
                </button>
              )}

              <div className="space-y-2">
                {course.chapters.map((ch) => {
                  const isActive = ch.id === activeChapter.id;
                  const locked = !ch.isFree && !enrolled;
                  const done = completedChapters.includes(ch.id);

                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setActiveChapterId(ch.id)}
                      className={`w-full text-left rounded-2xl border p-3.5 transition-all cursor-pointer ${
                        isActive
                          ? "border-[#0071E3] bg-[#0071E3]/[0.04]"
                          : "border-black/[0.06] bg-white hover:bg-[#F5F5F7]"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2.5">
                        <div className="flex items-start gap-2.5">
                          <span
                            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                              done
                                ? "bg-[#16A34A] text-white"
                                : locked
                                  ? "bg-[#E8E8ED] text-[#6E6E73]"
                                  : "bg-[#0071E3] text-white"
                            }`}
                          >
                            {done ? (
                              <CheckCircle2 className="h-3.5 w-3.5" />
                            ) : locked ? (
                              <Lock className="h-3 w-3" />
                            ) : (
                              <PlayCircle className="h-3.5 w-3.5" />
                            )}
                          </span>

                          <div>
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="text-[11px] font-medium text-[#6E6E73]">
                                Ch. {ch.number}
                              </span>
                              {ch.isFree ? (
                                <span className="rounded-full bg-[#16A34A]/15 px-2 py-0.5 text-[10px] font-semibold text-[#16A34A]">
                                  FREE
                                </span>
                              ) : locked ? (
                                <span className="rounded-full bg-[#FACC15]/40 px-2 py-0.5 text-[10px] font-semibold text-[#1D1D1F]">
                                  ₹499
                                </span>
                              ) : null}
                            </div>
                            <p className="text-xs sm:text-sm font-medium text-[#1D1D1F] mt-0.5">
                              {ch.title}
                            </p>
                          </div>
                        </div>

                        <span className="font-mono text-[11px] text-[#86868B] shrink-0">
                          {ch.duration}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {!enrolled && (
                <div className="rounded-2xl bg-[#1D1D1F] p-5 text-white space-y-3">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#FACC15]">
                    <Sparkles className="h-3.5 w-3.5" />
                    Unlock Full Access
                  </div>
                  <p className="text-xs text-[#A1A1A6] leading-relaxed">
                    Pay ₹499 once via Razorpay to unlock Chapters 2–7 and the 15-MCQ
                    certificate exam.
                  </p>
                  <button
                    type="button"
                    onClick={() => void startEnrollmentCheckout(course.id)}
                    className="w-full rounded-full bg-[#0071E3] hover:bg-[#0077ED] py-2.5 text-xs font-medium text-white transition-colors cursor-pointer"
                  >
                    Enroll via Razorpay — ₹499
                  </button>
                </div>
              )}

              <div className="flex items-center gap-2 rounded-2xl bg-[#F5F5F7] p-3.5 text-[11px] text-[#6E6E73]">
                <ShieldCheck className="h-4 w-4 text-[#16A34A] shrink-0" />
                <span>
                  Verified certificate via{" "}
                  <strong className="text-[#1D1D1F]">{BRAND_INFO.officialDomain}</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
