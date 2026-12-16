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
  Download,
  FileText,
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
        <span className="inline-block rounded-full bg-[#FBBC04] px-4 py-1 text-xs font-semibold text-[#202124]">
          Coming Soon
        </span>
        <h1 className="text-4xl sm:text-5xl font-semibold text-[#202124]">
          {course.title}
        </h1>
        <p className="text-[#5F6368] text-base sm:text-lg max-w-xl mx-auto">
          {course.description}
        </p>
        <Link
          href="/courses"
          className="inline-flex items-center gap-2 rounded-full bg-[#1A73E8] px-6 py-3 text-sm font-medium text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Courses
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
    <div className="min-h-screen bg-[#F8F9FA]">
      {/* Classroom Header */}
      <div className="border-b border-[#DADCE0] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row sm:items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <div className="space-y-1">
            <Link
              href="/courses"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#1A73E8] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Courses
            </Link>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#202124]">
              {course.title}
            </h1>
            <p className="text-xs text-[#5F6368]">
              Taught by <strong className="text-[#202124]">{course.instructor}</strong> •{" "}
              {BRAND_INFO.name}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {enrolled ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F4EA] border border-[#CEEAD6] px-4 py-2 text-xs font-semibold text-[#1E8E3E]">
                <CheckCircle2 className="h-4 w-4" />
                Full Access Unlocked (₹499)
              </span>
            ) : (
              <ShimmerButton
                variant="green"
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
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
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

            <div className="rounded-3xl border border-[#DADCE0] bg-white p-6 sm:p-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#E8F0FE] px-3.5 py-1 text-xs font-semibold text-[#1A73E8]">
                  Chapter {activeChapter.number} • {activeChapter.moduleTag}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-[#5F6368]">
                  <Clock className="h-3.5 w-3.5" />
                  {activeChapter.duration}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-semibold text-[#202124]">
                {activeChapter.title}
              </h2>
              <p className="text-sm text-[#5F6368] leading-relaxed">
                {activeChapter.summary}
              </p>

              <div className="pt-3 border-t border-[#E8EAED]">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5F6368] mb-3">
                  Key Takeaways
                </h3>
                <ul className="space-y-2">
                  {activeChapter.keyTopics.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-2.5 text-sm text-[#202124]"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#1E8E3E] shrink-0 mt-0.5" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Download Chapter PDF & Practice Sheet */}
              {!isChapterLocked && (activeChapter.pdfUrl || activeChapter.practiceUrl) && (
                <div className="pt-4 border-t border-[#E8EAED] flex flex-wrap gap-2.5">
                  {activeChapter.pdfUrl && (
                    <a
                      href={activeChapter.pdfUrl}
                      download
                      className="inline-flex items-center gap-2 rounded-full bg-[#E8F0FE] hover:bg-[#D2E3FC] px-4 py-2 text-xs font-semibold text-[#1A73E8] transition-colors"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download Chapter {activeChapter.number} PDF Guide
                    </a>
                  )}
                  {activeChapter.practiceUrl && (
                    <a
                      href={activeChapter.practiceUrl}
                      download
                      className="inline-flex items-center gap-2 rounded-full bg-[#E6F4EA] hover:bg-[#CEEAD6] px-4 py-2 text-xs font-semibold text-[#1E8E3E] transition-colors"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      Download Student Practice Sheet
                    </a>
                  )}
                  <a
                    href="/curriculum/pdfs/08-Student-Practice-Workbook-and-15-MCQ-Guide.pdf"
                    download
                    className="inline-flex items-center gap-2 rounded-full bg-[#FEF7E0] hover:bg-[#FEEFC3] px-4 py-2 text-xs font-semibold text-[#B06000] transition-colors"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Practice Workbook PDF
                  </a>
                </div>
              )}
            </div>

            <div className="rounded-3xl border border-[#DADCE0] bg-white p-6 sm:p-7">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1E8E3E]">
                    <Award className="h-4 w-4 text-[#FBBC04]" />
                    Final Certification &amp; 15-MCQ Exam
                  </div>
                  <h3 className="text-lg font-semibold text-[#202124]">
                    {allCompleted
                      ? "All 7 Chapters Completed! Claim Your Certificate"
                      : `Complete All Chapters (${completedCount}/${course.chapters.length})`}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5F6368]">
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
                      className="rounded-full border border-[#DADCE0] bg-[#F8F9FA] hover:bg-[#E8F0FE] px-4 py-2.5 text-xs font-medium text-[#1A73E8] cursor-pointer"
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
                      className="inline-flex items-center gap-1 rounded-full border border-[#DADCE0] px-4 py-2.5 text-xs font-medium text-[#202124] hover:bg-[#F8F9FA]"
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
            <div className="rounded-3xl border border-[#DADCE0] bg-white p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-[#202124]">
                  Chapter-Wise Syllabus
                </h3>
                <span className="rounded-full bg-[#E8F0FE] px-3 py-1 text-xs font-semibold text-[#1A73E8]">
                  {completedCount}/{course.chapters.length}
                </span>
              </div>

              <div className="h-2 w-full overflow-hidden rounded-full bg-[#E8EAED]">
                <div
                  className="h-full rounded-full bg-[#1E8E3E] transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              {!user && (
                <button
                  type="button"
                  onClick={() => openAuthModal(course.id)}
                  className="w-full rounded-full bg-[#E8F0FE] hover:bg-[#D2E3FC] py-2.5 px-3 text-xs font-medium text-[#1A73E8] cursor-pointer"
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
                          ? "border-[#1A73E8] bg-[#E8F0FE]/50"
                          : "border-[#E8EAED] bg-white hover:bg-[#F8F9FA]"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2.5">
                        <div className="flex items-start gap-2.5">
                          <span
                            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                              done
                                ? "bg-[#1E8E3E] text-white"
                                : locked
                                  ? "bg-[#E8EAED] text-[#5F6368]"
                                  : "bg-[#1A73E8] text-white"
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
                              <span className="text-[11px] font-medium text-[#5F6368]">
                                Ch. {ch.number}
                              </span>
                              {ch.isFree ? (
                                <span className="rounded-full bg-[#E6F4EA] px-2 py-0.5 text-[10px] font-semibold text-[#1E8E3E]">
                                  FREE
                                </span>
                              ) : locked ? (
                                <span className="rounded-full bg-[#FEF7E0] px-2 py-0.5 text-[10px] font-semibold text-[#B06000]">
                                  ₹499
                                </span>
                              ) : null}
                            </div>
                            <p className="text-xs sm:text-sm font-medium text-[#202124] mt-0.5">
                              {ch.title}
                            </p>
                          </div>
                        </div>

                        <span className="font-mono text-[11px] text-[#5F6368] shrink-0">
                          {ch.duration}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {!enrolled && (
                <div className="rounded-2xl bg-[#E8F0FE] border border-[#D2E3FC] p-5 space-y-3">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1A73E8]">
                    <Sparkles className="h-3.5 w-3.5 text-[#FBBC04]" />
                    Unlock Full Access
                  </div>
                  <p className="text-xs text-[#5F6368] leading-relaxed">
                    Pay ₹499 once via Razorpay to unlock Chapters 2–7 and the 15-MCQ
                    certificate exam.
                  </p>
                  <button
                    type="button"
                    onClick={() => void startEnrollmentCheckout(course.id)}
                    className="w-full rounded-full bg-[#1A73E8] hover:bg-[#1765CC] py-2.5 text-xs font-medium text-white transition-colors cursor-pointer"
                  >
                    Enroll via Razorpay — ₹499
                  </button>
                </div>
              )}

              <div className="flex items-center gap-2 rounded-2xl bg-[#F8F9FA] p-3.5 text-[11px] text-[#5F6368]">
                <ShieldCheck className="h-4 w-4 text-[#1E8E3E] shrink-0" />
                <span>
                  Verified certificate via{" "}
                  <strong className="text-[#202124]">{BRAND_INFO.officialDomain}</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
