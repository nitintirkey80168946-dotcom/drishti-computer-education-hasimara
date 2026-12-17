"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  Layers,
  LockOpen,
  MapPin,
  MessageCircle,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Star,
  UserCheck,
} from "lucide-react";
import { BRAND_INFO, COURSES, SHOWCASE_SLIDES } from "@/data/courses";
import {
  AuroraGridBackground,
  AutoSlidingShowcase,
  InfiniteMarquee,
  MotionReveal,
  ShimmerButton,
  SpotlightCard,
} from "@/components/ui/21st-primitives";
import { CourseCard } from "@/components/CourseCard";
import { GoogleFlowMeStudio } from "@/components/GoogleFlowMeStudio";
import { useAuth } from "@/context/AuthContext";

const MARQUEE_SKILLS = [
  { label: "AI & Smart Tools", badge: "ChatGPT & Gemini", color: "bg-[#1A73E8]" },
  { label: "Word Docx", badge: "Docs & Mail Merge", color: "bg-[#1A73E8]" },
  { label: "Excel Sheets", badge: "Formulas & Pivot", color: "bg-[#1E8E3E]" },
  { label: "PowerPoint Slides", badge: "Executive Decks", color: "bg-[#FBBC04]" },
  { label: "Professional Mailing", badge: "Gmail & Outlook", color: "bg-[#1A73E8]" },
  { label: "Import & Export Data", badge: "CSV, PDF & Sync", color: "bg-[#1E8E3E]" },
  { label: "Govt. Verified", badge: "drishticomputereducation.com", color: "bg-[#FBBC04]" },
];

export default function HomePage() {
  const { startEnrollmentCheckout, isEnrolledIn } = useAuth();
  const officeCourse = COURSES[0];
  const enrolled = isEnrolledIn(officeCourse.id);

  return (
    <div className="bg-white text-[#202124]">
      {/* GOOGLE PRODUCT HERO */}
      <AuroraGridBackground className="border-b border-[#E8EAED]">
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Hero Left */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.2, 0, 0, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#CEEAD6] bg-[#E6F4EA] px-4 py-1.5 text-xs font-medium text-[#1E8E3E]">
                <ShieldCheck className="h-4 w-4" />
                <span>Verified Govt. &amp; Authorized Center</span>
                <span className="text-[#A8DAB5]">•</span>
                <a
                  href={BRAND_INFO.officialSite}
                  target="_blank"
                  rel="noreferrer"
                  className="underline font-semibold text-[#1A73E8]"
                >
                  {BRAND_INFO.officialDomain}
                </a>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] text-[#202124] leading-[1.08]">
                Master{" "}
                <span className="google-text-gradient">AI for Office Work</span>{" "}
                with Guided Chapter-Wise Training
              </h1>

              <p className="max-w-2xl text-base sm:text-lg text-[#5F6368] leading-relaxed">
                Welcome to <strong className="text-[#202124]">{BRAND_INFO.name}</strong>{" "}
                ({BRAND_INFO.address}). Start the{" "}
                <strong className="text-[#1E8E3E]">Introduction chapter completely FREE</strong>
                , then unlock all 7 chapters covering{" "}
                <strong className="text-[#202124]">
                  AI Tools, Word Docx, Excel Sheets, PowerPoint, Mailing &amp; Import/Export of
                  Data
                </strong>{" "}
                for a one-time fee of{" "}
                <span className="inline-flex items-center rounded-full bg-[#FEF7E0] border border-[#FEEFC3] px-3 py-0.5 font-semibold text-[#202124]">
                  ₹499
                </span>
                .
              </p>

              {/* Material 3 Action Pills */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                {enrolled ? (
                  <Link href="/courses/ai-for-office-work">
                    <ShimmerButton variant="green" className="w-full sm:w-auto">
                      <PlayCircle className="h-5 w-5" />
                      Continue Classroom (Unlocked)
                      <ArrowRight className="h-4 w-4" />
                    </ShimmerButton>
                  </Link>
                ) : (
                  <ShimmerButton
                    variant="blue"
                    onClick={() => void startEnrollmentCheckout("ai-for-office-work")}
                    className="w-full sm:w-auto"
                  >
                    <LockOpen className="h-4 w-4" />
                    Enroll Now — ₹499 One-Time
                    <ArrowRight className="h-4 w-4" />
                  </ShimmerButton>
                )}

                <Link
                  href="/courses/ai-for-office-work"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#DADCE0] bg-white hover:bg-[#F8F9FA] px-6 py-3 text-sm font-medium text-[#1A73E8] transition-colors"
                >
                  <PlayCircle className="h-5 w-5" />
                  Start Free Intro Lesson
                </Link>
              </div>

              {/* Tonal Quick Facts */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
                {[
                  {
                    label: "One-Time Fee",
                    value: "₹499",
                    style: "bg-[#E8F0FE] border-[#D2E3FC] text-[#1A73E8]",
                  },
                  {
                    label: "Free Preview",
                    value: "Intro Lesson",
                    style: "bg-[#E6F4EA] border-[#CEEAD6] text-[#1E8E3E]",
                  },
                  {
                    label: "Final Exam",
                    value: "15 MCQs",
                    style: "bg-[#FEF7E0] border-[#FEEFC3] text-[#B06000]",
                  },
                  {
                    label: "Certificate",
                    value: "WhatsApp & Mail",
                    style: "bg-[#F8F9FA] border-[#DADCE0] text-[#202124]",
                  },
                ].map((stat) => (
                  <motion.div
                    key={stat.label}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                    className={`rounded-2xl border px-3.5 py-2.5 ${stat.style}`}
                  >
                    <span className="block text-[11px] font-medium opacity-80">
                      {stat.label}
                    </span>
                    <span className="block text-sm font-semibold">{stat.value}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Hero Right Google Showcase Card (Uncovered Image) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.2, 0, 0, 1] }}
              className="lg:col-span-5"
            >
              <div className="rounded-[28px] border border-[#DADCE0] bg-white p-3.5 shadow-xl shadow-[#1A73E8]/10">
                <Link
                  href="/courses/ai-for-office-work"
                  className="block relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#F8F9FA] group"
                >
                  <Image
                    src="/images/ai-office-course.jpg"
                    alt="AI for Office Work at Drishti Computer Education Hasimara"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <div className="rounded-2xl bg-[#E8F0FE] p-3.5">
                    <span className="text-[11px] font-semibold text-[#1A73E8] uppercase">
                      Instructor
                    </span>
                    <p className="text-sm font-semibold text-[#202124]">
                      Nitin Tirkey (Nitin Sir)
                    </p>
                    <p className="text-[11px] text-[#5F6368]">4 Yrs IT Educator</p>
                  </div>
                  <div className="rounded-2xl bg-[#FEF7E0] p-3.5">
                    <span className="text-[11px] font-semibold text-[#B06000] uppercase">
                      Hasimara Center
                    </span>
                    <p className="text-sm font-semibold text-[#202124]">Old Hasimara</p>
                    <p className="text-[11px] text-[#5F6368]">Near SBI Bank, 2nd Flr</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </AuroraGridBackground>

      {/* SKILL RIBBON */}
      <section className="border-b border-[#E8EAED] bg-white py-2">
        <InfiniteMarquee items={MARQUEE_SKILLS} />
      </section>

      {/* GOOGLE FLOW @me STUDIO SECTION */}
      <section className="bg-[#F0F4F9] border-b border-[#E8EAED] py-16 sm:py-20 px-4 sm:px-6">
        <MotionReveal>
          <div className="mx-auto max-w-4xl text-center space-y-3 mb-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#DADCE0] px-3.5 py-1 text-xs font-semibold text-[#1A73E8]">
              <Sparkles className="h-3.5 w-3.5 text-[#FBBC04]" />
              Google Flow @me Integration
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#202124]">
              Personalized AI Office Workflows with <span className="text-[#1A73E8]">@me</span>
            </h2>
            <p className="text-sm sm:text-base text-[#5F6368] max-w-2xl mx-auto">
              Sign in with your Google Account &amp; User Name to create your{" "}
              <strong className="text-[#202124]">@me</strong> profile and preview how AI
              automates Word, Excel, PowerPoint, and Mailing.
            </p>
          </div>
          <GoogleFlowMeStudio />
        </MotionReveal>
      </section>

      {/* AUTO-SLIDING SHOWCASE */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF7E0] border border-[#FEEFC3] px-3 py-1 text-xs font-semibold text-[#B06000]">
                <Sparkles className="h-3.5 w-3.5" />
                Course Highlights
              </span>
              <h2 className="mt-2 text-2xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#202124]">
                Inside Drishti Computer Education Hasimara
              </h2>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1A73E8] hover:underline"
            >
              Explore All Courses
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <AutoSlidingShowcase slides={SHOWCASE_SLIDES} />
        </MotionReveal>
      </section>

      {/* COURSE PRODUCT CARDS */}
      <section className="bg-[#F8F9FA] border-y border-[#E8EAED] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F0FE] px-3.5 py-1 text-xs font-semibold text-[#1A73E8]">
                <Layers className="h-3.5 w-3.5" />
                Chapter-Wise Courses
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#202124]">
                Select Your Course
              </h2>
              <p className="text-sm sm:text-base text-[#5F6368]">
                Start Chapter 1 Introduction free, sign in with Google (@me), and unlock
                lifetime access via Razorpay.
              </p>
            </div>
          </MotionReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {COURSES.map((course, idx) => (
              <MotionReveal key={course.id} delay={idx * 0.08}>
                <CourseCard course={course} />
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* INSTRUCTOR SPOTLIGHT: NITIN SIR */}
      <section id="instructor" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="overflow-hidden rounded-[32px] border border-[#DADCE0] bg-white shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 p-6 sm:p-10 lg:p-12">
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-sm">
                  <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-[#DADCE0] shadow-lg bg-[#111]">
                    <Image
                      src={BRAND_INFO.instructor.image}
                      alt="Nitin Tirkey - Nitin Sir"
                      fill
                      sizes="(max-width: 1024px) 100vw, 384px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between rounded-2xl bg-[#F8F9FA] border border-[#DADCE0] px-4 py-3">
                    <div>
                      <span className="block text-sm font-semibold text-[#202124]">
                        {BRAND_INFO.instructor.name}
                      </span>
                      <span className="block text-xs font-medium text-[#1A73E8]">
                        {BRAND_INFO.instructor.popularName}
                      </span>
                    </div>
                    <span className="rounded-full bg-[#FEF7E0] border border-[#FEEFC3] px-3 py-1 text-xs font-semibold text-[#B06000]">
                      4 Years Exp.
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#E6F4EA] border border-[#CEEAD6] px-3.5 py-1 text-xs font-semibold text-[#1E8E3E]">
                  <Star className="h-3.5 w-3.5 fill-[#FBBC04] text-[#FBBC04]" />
                  Lead Instructor Profile
                </div>

                <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#202124]">
                  {BRAND_INFO.instructor.name}{" "}
                  <span className="text-[#1A73E8]">({BRAND_INFO.instructor.popularName})</span>
                </h2>

                <p className="text-sm font-semibold text-[#1E8E3E]">
                  {BRAND_INFO.instructor.experience}
                </p>

                <p className="text-[#5F6368] text-base leading-relaxed">
                  {BRAND_INFO.instructor.bio}
                </p>

                <div className="space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5F6368]">
                    Expertise
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {BRAND_INFO.instructor.expertise.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#DADCE0] bg-[#F8F9FA] px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#202124]"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#1E8E3E]" />
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Social Links */}
                <div className="space-y-2.5 pt-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5F6368]">
                    Connect with Nitin Sir
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={BRAND_INFO.instructor.socials.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#DADCE0] bg-white hover:bg-[#FEF7E0] hover:border-[#FBBC04] px-4 py-2 text-xs font-semibold text-[#202124] transition-colors"
                    >
                      <svg className="h-4 w-4 text-[#E1306C]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm9.65 1.55a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Z" />
                      </svg>
                      Instagram
                    </a>

                    <a
                      href={BRAND_INFO.instructor.socials.facebook}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#DADCE0] bg-white hover:bg-[#E8F0FE] hover:border-[#1A73E8] px-4 py-2 text-xs font-semibold text-[#202124] transition-colors"
                    >
                      <svg className="h-4 w-4 text-[#1877F2]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M13.5 22v-8h2.7l.4-3H13.5V9.1c0-.87.24-1.46 1.5-1.46h1.6V4.95c-.28-.04-1.23-.12-2.34-.12-2.32 0-3.9 1.42-3.9 4.02V11H7.7v3h2.66v8h3.14Z" />
                      </svg>
                      Facebook
                    </a>

                    <a
                      href={BRAND_INFO.instructor.socials.youtube}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#DADCE0] bg-white hover:bg-[#FCE8E6] hover:border-[#EA4335] px-4 py-2 text-xs font-semibold text-[#202124] transition-colors"
                    >
                      <svg className="h-4 w-4 text-[#FF0000]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2 28.6 28.6 0 0 0 2 12a28.6 28.6 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.6 28.6 0 0 0 22 12a28.6 28.6 0 0 0-.42-4.81ZM10 15.1V8.9l5.33 3.1L10 15.1Z" />
                      </svg>
                      YouTube (@TheNitinTirkey)
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>
      </section>

      {/* TONAL BENTO: GOVT VERIFICATION, LOCATION & CERTIFICATION */}
      <section className="bg-[#F8F9FA] border-t border-[#E8EAED] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <MotionReveal delay={0.05}>
              <SpotlightCard className="p-7 h-full bg-[#E8F0FE] border-[#D2E3FC]">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#1A73E8] mb-4 shadow-xs">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-[#202124]">
                  Verified Govt. &amp; Authorized
                </h3>
                <p className="mt-2 text-sm text-[#5F6368] leading-relaxed">
                  Backed by Drishti Computer Education with verified Govt. &amp; official
                  recognition from{" "}
                  <a
                    href={BRAND_INFO.officialSite}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#1A73E8] underline"
                  >
                    drishticomputereducation.com
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  .
                </p>
              </SpotlightCard>
            </MotionReveal>

            <MotionReveal delay={0.1}>
              <SpotlightCard
                className="p-7 h-full bg-[#FEF7E0] border-[#FEEFC3]"
                spotlightColor="rgba(251, 188, 4, 0.2)"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#B06000] mb-4 shadow-xs">
                  <MapPin className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-[#202124]">
                  Old Hasimara Campus
                </h3>
                <p className="mt-2 text-sm text-[#5F6368] leading-relaxed">
                  Visit our center at{" "}
                  <strong className="text-[#202124]">{BRAND_INFO.address}</strong> for
                  admissions, practical guidance, and local support.
                </p>
              </SpotlightCard>
            </MotionReveal>

            <MotionReveal delay={0.15}>
              <SpotlightCard
                className="p-7 h-full bg-[#E6F4EA] border-[#CEEAD6]"
                spotlightColor="rgba(30, 142, 62, 0.16)"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#1E8E3E] mb-4 shadow-xs">
                  <Award className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-[#202124]">
                  15-MCQ Exam &amp; Delivery
                </h3>
                <p className="mt-2 text-sm text-[#5F6368] leading-relaxed">
                  Fill student details, pass the 15-MCQ test, and receive your verified
                  certificate on WhatsApp &amp; Email.
                </p>
              </SpotlightCard>
            </MotionReveal>
          </div>

          <MotionReveal>
            <div className="rounded-3xl border border-[#DADCE0] bg-white p-6 sm:p-10">
              <div className="text-center max-w-xl mx-auto mb-8">
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#202124]">
                  How Your Certification Works
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  {
                    step: "01",
                    title: "Google Sign-In (@me)",
                    desc: "Start Chapter 1 free. Sign in with Google Account & User Name.",
                    icon: UserCheck,
                    color: "bg-[#E8F0FE] text-[#1A73E8]",
                  },
                  {
                    step: "02",
                    title: "₹499 Razorpay Unlock",
                    desc: "Pay ₹499 once via Razorpay to unlock all 7 chapters & PDFs.",
                    icon: LockOpen,
                    color: "bg-[#FEF7E0] text-[#B06000]",
                  },
                  {
                    step: "03",
                    title: "Details + 15-MCQ",
                    desc: "Submit Full Name, Father's Name, Aadhar, WhatsApp & Email + 15 MCQs.",
                    icon: ClipboardCheck,
                    color: "bg-[#E6F4EA] text-[#1E8E3E]",
                  },
                  {
                    step: "04",
                    title: "WhatsApp & Email",
                    desc: "Receive your verified certificate via WhatsApp & Email.",
                    icon: MessageCircle,
                    color: "bg-[#E8F0FE] text-[#1A73E8]",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.step}
                      className="rounded-2xl border border-[#E8EAED] bg-[#F8F9FA] p-5 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.color}`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-xl font-semibold text-[#DADCE0]">
                          {item.step}
                        </span>
                      </div>
                      <h3 className="text-sm font-semibold text-[#202124]">{item.title}</h3>
                      <p className="text-xs text-[#5F6368] leading-relaxed">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}
