"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Award,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  MapPin,
  MessageCircle,
  PlayCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { BRAND_INFO, COURSES, SHOWCASE_SLIDES } from "@/data/courses";
import {
  AuroraGridBackground,
  AutoSlidingShowcase,
  InfiniteMarquee,
  MotionReveal,
  ShimmerButton,
} from "@/components/ui/21st-primitives";
import { CourseCard } from "@/components/CourseCard";
import { GoogleFlowMeStudio } from "@/components/GoogleFlowMeStudio";
import { useAuth } from "@/context/AuthContext";

const MARQUEE_SKILLS = [
  { label: "AI & Smart Tools", badge: "ChatGPT & Gemini", color: "bg-[#0071E3]" },
  { label: "Word Docx", badge: "Docs & Mail Merge", color: "bg-[#0071E3]" },
  { label: "Excel Sheets", badge: "Formulas & Pivot", color: "bg-[#16A34A]" },
  { label: "PowerPoint Slides", badge: "Executive Decks", color: "bg-[#FACC15]" },
  { label: "Mailing", badge: "Gmail & Outlook", color: "bg-[#0071E3]" },
  { label: "Import & Export", badge: "CSV, PDF & Sync", color: "bg-[#16A34A]" },
  { label: "Govt. Verified", badge: "drishticomputereducation.com", color: "bg-[#FACC15]" },
];

export default function HomePage() {
  const { startEnrollmentCheckout, isEnrolledIn } = useAuth();
  const officeCourse = COURSES[0];
  const enrolled = isEnrolledIn(officeCourse.id);

  return (
    <div className="bg-white text-[#1D1D1F]">
      {/* HERO 1: APPLE PRODUCT FLAGSHIP LIGHT SECTION */}
      <AuroraGridBackground className="pt-14 pb-16 sm:pt-20 sm:pb-24">
        <section className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            className="space-y-4"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] border border-black/[0.06] px-4 py-1.5 text-xs font-medium text-[#1D1D1F]">
              <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
              <span>{BRAND_INFO.name}</span>
              <span className="text-[#86868B]">•</span>
              <span className="text-[#0071E3] font-semibold">Free Intro Video</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-semibold tracking-[-0.035em] text-[#1D1D1F] leading-[1.05]">
              AI for Office Work.
            </h1>

            <p className="mx-auto max-w-2xl text-lg sm:text-2xl font-normal tracking-[-0.015em] text-[#6E6E73]">
              Master AI Tools, Word Docx, Excel Sheets, PowerPoint, Mailing &amp; Data
              Import/Export. Chapter-wise recorded videos.{" "}
              <span className="text-[#1D1D1F] font-semibold">Just ₹499 one-time.</span>
            </p>

            {/* Twin Apple Pill CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-3">
              {enrolled ? (
                <Link href="/courses/ai-for-office-work">
                  <ShimmerButton variant="green">
                    Continue Classroom
                    <ChevronRight className="h-4 w-4" />
                  </ShimmerButton>
                </Link>
              ) : (
                <ShimmerButton
                  variant="blue"
                  onClick={() => void startEnrollmentCheckout("ai-for-office-work")}
                >
                  Enroll Now — ₹499
                </ShimmerButton>
              )}

              <Link
                href="/courses/ai-for-office-work"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#0071E3] px-6 py-3 text-sm font-medium text-[#0071E3] hover:bg-[#0071E3] hover:text-white transition-colors"
              >
                <PlayCircle className="h-4 w-4" />
                Watch Free Intro
              </Link>
            </div>
          </motion.div>

          {/* Centered Apple Display Product Frame */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
            className="mt-12 mx-auto max-w-4xl"
          >
            <div className="relative overflow-hidden rounded-[32px] border border-black/[0.08] bg-[#F5F5F7] p-3 sm:p-5 shadow-2xl shadow-black/10">
              <div className="relative overflow-hidden rounded-[22px] bg-white">
                <img
                  src="/images/ai-office-course.jpg"
                  alt="AI for Office Work — Drishti Computer Education Hasimara"
                  className="w-full aspect-[16/9] object-cover"
                />
                <Link
                  href="/courses/ai-for-office-work"
                  className="group absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/55 via-transparent to-transparent p-5 sm:p-8"
                >
                  <div className="text-left text-white">
                    <span className="inline-block rounded-full bg-[#FACC15] px-3 py-0.5 text-[11px] font-bold text-[#1D1D1F]">
                      Chapter 1 Free Preview
                    </span>
                    <p className="mt-1.5 text-base sm:text-xl font-semibold tracking-tight">
                      Taught by Nitin Tirkey (Nitin Sir)
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-md px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#1D1D1F] shadow-lg group-hover:scale-105 transition-transform">
                    <PlayCircle className="h-4 w-4 text-[#0071E3]" />
                    Play Free Intro
                  </span>
                </Link>
              </div>
            </div>
          </motion.div>
        </section>
      </AuroraGridBackground>

      {/* SUBTLE SKILL RIBBON */}
      <section className="border-y border-black/[0.06] bg-white py-2">
        <InfiniteMarquee items={MARQUEE_SKILLS} />
      </section>

      {/* HERO 2: APPLE PRO DARK — GOOGLE FLOW @me SHOWCASE */}
      <section className="bg-black text-white py-20 sm:py-24 px-4 sm:px-6">
        <MotionReveal>
          <div className="mx-auto max-w-5xl text-center space-y-4 mb-12">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-medium text-[#FACC15]">
              <Sparkles className="h-3.5 w-3.5" />
              Powered by @me Google Flow
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] text-[#F5F5F7]">
              Work with AI. Personalized to @me.
            </h2>
            <p className="mx-auto max-w-2xl text-base sm:text-xl text-[#86868B]">
              Sign in with your Google Account &amp; Name to activate your{" "}
              <strong className="text-white">@me</strong> student profile and master
              everyday office automation.
            </p>
          </div>

          <GoogleFlowMeStudio />
        </MotionReveal>
      </section>

      {/* APPLE 2-UP EDGE-TO-EDGE PROMO BENTO GRID */}
      <section id="instructor" className="bg-white p-3 sm:p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {/* TILE 1: NITIN SIR (LIGHT #F5F5F7) */}
          <MotionReveal>
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-[28px] bg-[#F5F5F7] p-8 sm:p-12 text-center">
              <div className="space-y-3">
                <span className="inline-block rounded-full bg-[#FACC15] px-3 py-0.5 text-[11px] font-bold text-[#1D1D1F]">
                  4 Years Of Experience IT Educator
                </span>
                <h3 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#1D1D1F]">
                  Nitin Tirkey (Nitin Sir)
                </h3>
                <p className="mx-auto max-w-md text-sm sm:text-base text-[#6E6E73]">
                  Expertise in Artificial Intelligence, Computer Applications, Graphic
                  Designer, Web Designer &amp; Developer, UI &amp; UX Developer.
                </p>
                <div className="flex flex-wrap justify-center gap-1.5 pt-2">
                  {BRAND_INFO.instructor.expertise.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-white border border-black/[0.06] px-3 py-1 text-xs font-medium text-[#1D1D1F]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 mx-auto w-56 sm:w-64 overflow-hidden rounded-[24px] border-4 border-white shadow-xl">
                <img
                  src={BRAND_INFO.instructor.image}
                  alt="Nitin Tirkey - Nitin Sir"
                  className="w-full aspect-square object-cover"
                />
              </div>
            </div>
          </MotionReveal>

          {/* TILE 2: AI FOR BUSINESS COMING SOON (PRO BLACK) */}
          <MotionReveal delay={0.08}>
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-[28px] bg-black p-8 sm:p-12 text-center text-white">
              <div className="space-y-3">
                <span className="inline-block rounded-full bg-[#FACC15] px-3 py-0.5 text-[11px] font-bold text-[#1D1D1F]">
                  Coming Soon
                </span>
                <h3 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#F5F5F7]">
                  AI for Business.
                </h3>
                <p className="mx-auto max-w-md text-sm sm:text-base text-[#86868B]">
                  Automated customer chat, AI marketing creatives &amp; smart sales
                  analytics for business owners.
                </p>
                <div className="pt-2">
                  <Link
                    href="/courses"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#2997FF] hover:underline"
                  >
                    Join Priority Waitlist
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="mt-8 mx-auto w-full max-w-md overflow-hidden rounded-[22px] border border-white/10 bg-[#1D1D1F]">
                <img
                  src="/images/ai-business-course.svg"
                  alt="AI for Business Coming Soon"
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>
            </div>
          </MotionReveal>

          {/* TILE 3: VERIFIED CERTIFICATION + 15-MCQ */}
          <MotionReveal delay={0.05}>
            <div className="flex h-full flex-col justify-between rounded-[28px] bg-[#F5F5F7] p-8 sm:p-12 text-center">
              <div className="space-y-3">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#16A34A]/15 text-[#16A34A]">
                  <Award className="h-6 w-6" />
                </div>
                <h3 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#1D1D1F]">
                  Verified Certification.
                </h3>
                <p className="mx-auto max-w-md text-sm sm:text-base text-[#6E6E73]">
                  Fill your Full Name, Father&apos;s Name, Aadhar No, WhatsApp &amp; Email,
                  pass a short 15-MCQ exam, and receive your certificate via WhatsApp &amp;
                  Email.
                </p>
                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <Link
                    href="/certificate"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#0071E3] hover:underline"
                  >
                    Open Certification Portal
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-2.5 max-w-md mx-auto w-full">
                {[
                  { label: "15 MCQs", sub: "Quick Exam" },
                  { label: "WhatsApp", sub: "Instant Copy" },
                  { label: "Email", sub: "Digital PDF" },
                ].map((box) => (
                  <div
                    key={box.label}
                    className="rounded-2xl bg-white p-3.5 border border-black/[0.05]"
                  >
                    <p className="text-sm font-semibold text-[#1D1D1F]">{box.label}</p>
                    <p className="text-[11px] text-[#6E6E73]">{box.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </MotionReveal>

          {/* TILE 4: GOVT VERIFIED & HASIMARA CAMPUS */}
          <MotionReveal delay={0.1}>
            <div className="flex h-full flex-col justify-between rounded-[28px] bg-gradient-to-br from-[#0071E3] via-[#005BB5] to-[#16A34A] p-8 sm:p-12 text-center text-white">
              <div className="space-y-3">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-[#FACC15]">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h3 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em]">
                  Old Hasimara Campus.
                </h3>
                <p className="mx-auto max-w-md text-sm sm:text-base text-white/85">
                  Verified Govt. &amp; Authorized Center from{" "}
                  <a
                    href={BRAND_INFO.officialSite}
                    target="_blank"
                    rel="noreferrer"
                    className="underline font-semibold text-[#FACC15] inline-flex items-center gap-1"
                  >
                    {BRAND_INFO.officialDomain}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </p>
              </div>

              <div className="mt-8 mx-auto max-w-md w-full rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 p-5 text-left space-y-2 text-sm">
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[#FACC15] shrink-0 mt-0.5" />
                  <span>
                    <strong>Drishti Computer Education Hasimara</strong>
                    <br />
                    {BRAND_INFO.address}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-white/90 pt-1">
                  <MessageCircle className="h-4 w-4 text-[#FACC15] shrink-0" />
                  <span>Online Recorded Access + Offline Guidance Available</span>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* APPLE TV+ STYLE SLIDING SHOWCASE */}
      <section className="bg-white py-16 sm:py-24 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#1D1D1F]">
              Inside the Classroom.
            </h2>
            <p className="text-base sm:text-lg text-[#6E6E73]">
              Smooth chapter-wise lessons, Razorpay unlock, and instant certification.
            </p>
          </div>
          <AutoSlidingShowcase slides={SHOWCASE_SLIDES} />
        </div>
      </section>

      {/* APPLE STORE PRODUCT CARDS SECTION */}
      <section className="bg-[#F5F5F7] py-16 sm:py-24 px-4 sm:px-6 border-t border-black/[0.06]">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#1D1D1F]">
                Courses.{" "}
                <span className="text-[#6E6E73]">Pick the skill you want next.</span>
              </h2>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-1 text-sm font-medium text-[#0071E3] hover:underline shrink-0"
            >
              View all in Store
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {COURSES.map((course, idx) => (
              <MotionReveal key={course.id} delay={idx * 0.08}>
                <CourseCard course={course} />
              </MotionReveal>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-xs text-[#6E6E73]">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
              Chapter 1 Introduction Free
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#0071E3]" />
              One-Time ₹499 Razorpay Fee
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#EAB308]" />
              WhatsApp &amp; Email Certificate
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
