"use client";

import React, { useState } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  FileCheck2,
  Lock,
  Mail,
  MessageCircle,
  Printer,
  RotateCcw,
  ShieldCheck,
  User,
} from "lucide-react";
import { BRAND_INFO, COURSES } from "@/data/courses";
import { COURSE_MCQ_QUESTIONS, PASSING_SCORE } from "@/data/quiz";
import { useAuth } from "@/context/AuthContext";
import type { CertificateRecord } from "@/lib/store";
import { AuroraGridBackground, ShimmerButton } from "@/components/ui/21st-primitives";

export default function CertificatePage() {
  const {
    user,
    isEnrolledIn,
    completedChapters,
    certificates,
    openAuthModal,
    startEnrollmentCheckout,
    completeAllChapters,
    refreshSession,
    showToast,
  } = useAuth();

  const course = COURSES[0];
  const enrolled = isEnrolledIn(course.id);
  const allChaptersDone =
    course.chapters.length > 0 &&
    course.chapters.every((ch) => completedChapters.includes(ch.id));

  const existingCert = certificates.find((c) => c.courseId === course.id) || null;

  const [step, setStep] = useState<"details" | "mcq">("details");
  const [retakeMode, setRetakeMode] = useState(false);
  const [fullName, setFullName] = useState<string | null>(null);
  const [fatherName, setFatherName] = useState("");
  const [aadharNo, setAadharNo] = useState("");
  const [whatsappNo, setWhatsappNo] = useState("");
  const [email, setEmail] = useState<string | null>(null);

  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [failedResult, setFailedResult] = useState<{
    score: number;
    totalQuestions: number;
    message: string;
  } | null>(null);
  const [issuedCert, setIssuedCert] = useState<CertificateRecord | null>(null);

  const effectiveFullName = fullName ?? user?.name ?? "";
  const effectiveEmail = email ?? user?.email ?? "";
  const activeCert = issuedCert || (!retakeMode ? existingCert : null);
  const activeStep: "details" | "mcq" | "result" = activeCert ? "result" : step;

  const handleDetailsNext = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const aadharDigits = aadharNo.replace(/\D/g, "");
    const waDigits = whatsappNo.replace(/\D/g, "");

    if (effectiveFullName.trim().length < 2) {
      setError("Please enter your Full Name.");
      return;
    }
    if (fatherName.trim().length < 2) {
      setError("Please enter your Father's Name.");
      return;
    }
    if (aadharDigits.length !== 12) {
      setError("Aadhar Number must be exactly 12 digits.");
      return;
    }
    if (waDigits.length < 10) {
      setError("WhatsApp Number must be at least 10 digits.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(effectiveEmail.trim())) {
      setError("Please enter a valid Email address.");
      return;
    }
    setStep("mcq");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleMcqSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setFailedResult(null);

    const answeredCount = Object.keys(answers).length;
    if (answeredCount < COURSE_MCQ_QUESTIONS.length) {
      setError(
        `Please answer all ${COURSE_MCQ_QUESTIONS.length} MCQs (${answeredCount}/${COURSE_MCQ_QUESTIONS.length} answered).`
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/certificate/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseId: course.id,
          fullName: effectiveFullName,
          fatherName,
          aadharNo,
          whatsappNo,
          email: effectiveEmail,
          answers,
        }),
      });

      const data = (await res.json()) as {
        error?: string;
        passed?: boolean;
        score?: number;
        totalQuestions?: number;
        message?: string;
        certificate?: CertificateRecord;
      };

      if (!res.ok) {
        setError(data.error || "Could not submit assessment.");
        return;
      }

      if (!data.passed) {
        setFailedResult({
          score: data.score || 0,
          totalQuestions: data.totalQuestions || 15,
          message: data.message || "Score below passing marks.",
        });
        return;
      }

      if (data.certificate) {
        setIssuedCert(data.certificate);
        setRetakeMode(false);
        await refreshSession();
        showToast("Certificate issued and sent to WhatsApp & Email!");
        void confetti({
          particleCount: 110,
          spread: 75,
          origin: { y: 0.6 },
        });
      }
    } catch {
      setError("Network error submitting assessment.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!user || !enrolled || !allChaptersDone) {
    return (
      <AuroraGridBackground className="min-h-[82vh] py-16 px-4">
        <div className="mx-auto max-w-xl rounded-[28px] border border-[#DADCE0] bg-white p-7 sm:p-10 shadow-sm space-y-6 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E8F0FE] text-[#1A73E8]">
            <Lock className="h-6 w-6" />
          </div>

          <div className="space-y-2">
            <span className="inline-block rounded-full bg-[#FEF7E0] border border-[#FEEFC3] px-3.5 py-1 text-xs font-semibold text-[#B06000]">
              Certification Portal
            </span>
            <h1 className="text-2xl sm:text-3xl font-semibold text-[#202124]">
              Complete Course Steps First
            </h1>
            <p className="text-sm text-[#5F6368]">
              Finish these steps to unlock your certification form &amp; 15-MCQ exam.
            </p>
          </div>

          <div className="space-y-3 text-left">
            <div className="flex items-center justify-between rounded-2xl bg-[#F8F9FA] p-4 border border-[#E8EAED]">
              <div className="flex items-center gap-3">
                <CheckCircle2
                  className={`h-5 w-5 ${user ? "text-[#1E8E3E]" : "text-[#DADCE0]"}`}
                />
                <div>
                  <p className="text-sm font-semibold text-[#202124]">
                    1. Google (@me) Sign-In
                  </p>
                  <p className="text-xs text-[#5F6368]">
                    {user ? `Signed in as ${user.name}` : "Sign in to link your profile"}
                  </p>
                </div>
              </div>
              {!user && (
                <button
                  type="button"
                  onClick={() => openAuthModal(course.id)}
                  className="rounded-full bg-[#1A73E8] px-4 py-1.5 text-xs font-medium text-white cursor-pointer"
                >
                  Sign In
                </button>
              )}
            </div>

            <div className="flex items-center justify-between rounded-2xl bg-[#F8F9FA] p-4 border border-[#E8EAED]">
              <div className="flex items-center gap-3">
                <CheckCircle2
                  className={`h-5 w-5 ${enrolled ? "text-[#1E8E3E]" : "text-[#DADCE0]"}`}
                />
                <div>
                  <p className="text-sm font-semibold text-[#202124]">
                    2. Unlock Course (₹499 Razorpay)
                  </p>
                  <p className="text-xs text-[#5F6368]">
                    {enrolled ? "Unlocked" : "One-time fee for all 7 chapters"}
                  </p>
                </div>
              </div>
              {user && !enrolled && (
                <button
                  type="button"
                  onClick={() => void startEnrollmentCheckout(course.id)}
                  className="rounded-full bg-[#1E8E3E] px-4 py-1.5 text-xs font-medium text-white cursor-pointer"
                >
                  Pay ₹499
                </button>
              )}
            </div>

            <div className="flex items-center justify-between rounded-2xl bg-[#F8F9FA] p-4 border border-[#E8EAED]">
              <div className="flex items-center gap-3">
                <CheckCircle2
                  className={`h-5 w-5 ${
                    allChaptersDone ? "text-[#1E8E3E]" : "text-[#DADCE0]"
                  }`}
                />
                <div>
                  <p className="text-sm font-semibold text-[#202124]">
                    3. Complete All 7 Chapters
                  </p>
                  <p className="text-xs text-[#5F6368]">
                    {completedChapters.length}/{course.chapters.length} completed
                  </p>
                </div>
              </div>
              {enrolled && !allChaptersDone && (
                <div className="flex items-center gap-2">
                  <Link
                    href="/courses/ai-for-office-work"
                    className="rounded-full border border-[#DADCE0] bg-white px-3 py-1.5 text-xs font-medium text-[#202124]"
                  >
                    Watch
                  </Link>
                  <button
                    type="button"
                    onClick={() => void completeAllChapters(course.id)}
                    className="rounded-full bg-[#FBBC04] px-3 py-1.5 text-xs font-semibold text-[#202124] cursor-pointer"
                  >
                    Mark Done
                  </button>
                </div>
              )}
            </div>
          </div>

          <Link
            href="/courses/ai-for-office-work"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1A73E8] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to Classroom
          </Link>
        </div>
      </AuroraGridBackground>
    );
  }

  const answeredCount = Object.keys(answers).length;

  return (
    <div className="min-h-screen bg-[#F8F9FA] py-12 sm:py-16 px-4">
      <div className="mx-auto max-w-4xl space-y-8">
        {/* Header */}
        <div className="no-print text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F4EA] border border-[#CEEAD6] px-3.5 py-1 text-xs font-semibold text-[#1E8E3E]">
            <Award className="h-3.5 w-3.5" />
            Drishti Computer Education Hasimara
          </span>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#202124]">
            {activeStep === "details" && "Certification Details"}
            {activeStep === "mcq" && "15-Question MCQ Exam"}
            {activeStep === "result" && "Certificate Issued"}
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {[
              { id: "details", label: "1. Student Details" },
              { id: "mcq", label: "2. 15-MCQ Exam" },
              { id: "result", label: "3. WhatsApp & Email" },
            ].map((s) => (
              <span
                key={s.id}
                className={`rounded-full px-4 py-1.5 text-xs font-medium ${
                  activeStep === s.id
                    ? "bg-[#1A73E8] text-white"
                    : "bg-white border border-[#DADCE0] text-[#5F6368]"
                }`}
              >
                {s.label}
              </span>
            ))}
          </div>
        </div>

        {/* STEP 1: DETAILS */}
        {activeStep === "details" && (
          <motion.form
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleDetailsNext}
            className="rounded-[28px] border border-[#DADCE0] bg-white p-6 sm:p-10 shadow-sm space-y-6"
          >
            <div className="flex items-center gap-3 pb-4 border-b border-[#E8EAED]">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E8F0FE] text-[#1A73E8]">
                <User className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#202124]">
                  Student Certification Details
                </h2>
                <p className="text-xs text-[#5F6368]">
                  Printed on your certificate and sent to your WhatsApp &amp; Email.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-medium text-[#202124] mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={effectiveFullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-[#DADCE0] bg-[#F8F9FA] px-4 py-3 text-sm text-[#202124] focus:border-[#1A73E8] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#202124] mb-1.5">
                  Father&apos;s Name *
                </label>
                <input
                  type="text"
                  required
                  value={fatherName}
                  onChange={(e) => setFatherName(e.target.value)}
                  placeholder="Enter father's name"
                  className="w-full rounded-xl border border-[#DADCE0] bg-[#F8F9FA] px-4 py-3 text-sm text-[#202124] focus:border-[#1A73E8] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#202124] mb-1.5">
                  Aadhar No (12 Digits) *
                </label>
                <input
                  type="text"
                  required
                  inputMode="numeric"
                  maxLength={14}
                  value={aadharNo}
                  onChange={(e) => setAadharNo(e.target.value)}
                  placeholder="1234 5678 9012"
                  className="w-full rounded-xl border border-[#DADCE0] bg-[#F8F9FA] px-4 py-3 text-sm font-mono text-[#202124] focus:border-[#1A73E8] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#202124] mb-1.5">
                  WhatsApp No *
                </label>
                <input
                  type="tel"
                  required
                  inputMode="numeric"
                  value={whatsappNo}
                  onChange={(e) => setWhatsappNo(e.target.value)}
                  placeholder="10-digit WhatsApp number"
                  className="w-full rounded-xl border border-[#DADCE0] bg-[#F8F9FA] px-4 py-3 text-sm font-mono text-[#202124] focus:border-[#1A73E8] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[#202124] mb-1.5">
                  Email / Mail ID *
                </label>
                <input
                  type="email"
                  required
                  value={effectiveEmail}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@gmail.com"
                  className="w-full rounded-xl border border-[#DADCE0] bg-[#F8F9FA] px-4 py-3 text-sm text-[#202124] focus:border-[#1A73E8] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {error && (
              <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <p className="text-xs text-[#5F6368]">
                Passing score: {PASSING_SCORE}/15 in the MCQ exam
              </p>
              <ShimmerButton type="submit" variant="blue" className="w-full sm:w-auto">
                Continue to 15-MCQ Exam
                <ChevronRight className="h-4 w-4" />
              </ShimmerButton>
            </div>
          </motion.form>
        )}

        {/* STEP 2: 15-MCQ */}
        {activeStep === "mcq" && (
          <motion.form
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleMcqSubmit}
            className="space-y-6"
          >
            <div className="sticky top-24 z-20 flex flex-wrap items-center justify-between gap-3 rounded-full bg-white/95 backdrop-blur-md border border-[#DADCE0] px-5 py-3 shadow-sm">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#202124]">
                <ClipboardCheck className="h-4 w-4 text-[#1A73E8]" />
                <span>
                  Answered {answeredCount} of {COURSE_MCQ_QUESTIONS.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setStep("details")}
                className="text-xs font-medium text-[#1A73E8] hover:underline cursor-pointer"
              >
                Edit Details
              </button>
            </div>

            {failedResult && (
              <div className="rounded-2xl border border-[#FEEFC3] bg-[#FEF7E0] p-5 text-sm text-[#202124] space-y-1">
                <p className="font-semibold">
                  Score: {failedResult.score}/{failedResult.totalQuestions}
                </p>
                <p className="text-xs text-[#5F6368]">{failedResult.message}</p>
              </div>
            )}

            <div className="space-y-4">
              {COURSE_MCQ_QUESTIONS.map((q, qIndex) => {
                const selected = answers[q.id];
                return (
                  <div
                    key={q.id}
                    className="rounded-3xl border border-[#DADCE0] bg-white p-6 space-y-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#E8F0FE] px-3 py-1 text-[11px] font-semibold text-[#1A73E8]">
                        Q{qIndex + 1}/15 • {q.module}
                      </span>
                      {selected !== undefined && (
                        <span className="text-xs font-medium text-[#1E8E3E]">
                          Selected ✓
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-medium text-[#202124] leading-snug">
                      {q.question}
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt, optIdx) => {
                        const isPicked = selected === optIdx;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                            }
                            className={`flex items-start gap-2.5 rounded-2xl border p-3.5 text-left text-xs sm:text-sm transition-all cursor-pointer ${
                              isPicked
                                ? "border-[#1A73E8] bg-[#E8F0FE] text-[#202124] font-semibold"
                                : "border-[#E8EAED] bg-[#F8F9FA] text-[#5F6368] hover:bg-[#F0F4F9]"
                            }`}
                          >
                            <span
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                                isPicked
                                  ? "bg-[#1A73E8] text-white"
                                  : "bg-white text-[#5F6368] border border-[#DADCE0]"
                              }`}
                            >
                              {String.fromCharCode(65 + optIdx)}
                            </span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {error && (
              <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl border border-[#DADCE0] bg-white p-6">
              <p className="text-xs text-[#5F6368]">
                Certificate will be dispatched to <strong>{whatsappNo}</strong> &amp;{" "}
                <strong>{effectiveEmail}</strong> &amp; logged to Google Sheets.
              </p>
              <ShimmerButton
                type="submit"
                variant="green"
                disabled={submitting}
                className="w-full sm:w-auto"
              >
                <FileCheck2 className="h-4 w-4" />
                {submitting ? "Submitting..." : "Submit & Get Certificate"}
              </ShimmerButton>
            </div>
          </motion.form>
        )}

        {/* STEP 3: CERTIFICATE RESULT */}
        {activeStep === "result" && activeCert && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <div className="no-print grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-3xl border border-[#CEEAD6] bg-[#E6F4EA] p-6 space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#1E8E3E]">
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp Dispatch ({activeCert.whatsappNo})
                </div>
                <p className="text-xs text-[#202124]">
                  {activeCert.whatsappDispatch.detail}
                </p>
                <a
                  href={activeCert.whatsappDispatch.waLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1E8E3E] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#188038]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send on WhatsApp
                </a>
              </div>

              <div className="rounded-3xl border border-[#D2E3FC] bg-[#E8F0FE] p-6 space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#1A73E8]">
                  <Mail className="h-5 w-5" />
                  Email Dispatch ({activeCert.email})
                </div>
                <p className="text-xs text-[#202124]">
                  {activeCert.emailDispatch.detail}
                </p>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1A73E8] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#1765CC] cursor-pointer"
                >
                  <Printer className="h-4 w-4" />
                  Print / Save PDF
                </button>
              </div>
            </div>

            <div className="print-only-certificate relative overflow-hidden rounded-[28px] border-4 border-[#1A73E8] bg-white p-7 sm:p-12 shadow-xl">
              <div className="absolute top-0 left-0 right-0 h-2.5 google-bar-gradient" />
              <div className="absolute bottom-0 left-0 right-0 h-2.5 google-bar-gradient" />

              <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F4EA] border border-[#CEEAD6] px-4 py-1 text-xs font-semibold text-[#1E8E3E]">
                  <ShieldCheck className="h-4 w-4" />
                  VERIFIED GOVT. &amp; AUTHORIZED • {BRAND_INFO.officialDomain}
                </div>

                <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#202124]">
                  {BRAND_INFO.name}
                </h2>
                <p className="text-xs sm:text-sm text-[#5F6368]">
                  {BRAND_INFO.address}
                </p>

                <div className="py-2">
                  <span className="inline-block border-y-2 border-[#FBBC04] px-6 py-1.5 text-sm sm:text-base font-semibold uppercase tracking-widest text-[#202124]">
                    Certificate of Completion
                  </span>
                </div>

                <p className="text-sm text-[#5F6368]">This is proudly awarded to</p>

                <p className="text-2xl sm:text-4xl font-semibold text-[#202124]">
                  {activeCert.fullName}
                </p>
                <p className="text-sm text-[#5F6368]">
                  S/O, D/O <strong className="text-[#202124]">{activeCert.fatherName}</strong>{" "}
                  • Aadhar: <span className="font-mono">{activeCert.aadharNo}</span>
                </p>

                <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#5F6368] leading-relaxed pt-2">
                  for completing all 7 recorded chapters and passing the 15-MCQ exam with{" "}
                  <strong className="text-[#1E8E3E]">
                    {activeCert.score}/{activeCert.totalQuestions}
                  </strong>{" "}
                  in <strong className="text-[#1A73E8]">{activeCert.courseTitle}</strong>.
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-[#E8EAED] pt-6 text-xs text-[#5F6368]">
                  <div className="text-left">
                    <span className="block text-[10px] uppercase tracking-wider">
                      Certificate ID
                    </span>
                    <span className="font-mono text-sm font-semibold text-[#202124]">
                      {activeCert.certificateId}
                    </span>
                  </div>

                  <div className="text-center">
                    <span className="block text-[10px] uppercase tracking-wider">
                      Issued Date
                    </span>
                    <span className="text-sm font-semibold text-[#202124]">
                      {new Date(activeCert.issuedAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="block text-sm font-semibold text-[#202124]">
                      {BRAND_INFO.instructor.name} ({BRAND_INFO.instructor.popularName})
                    </span>
                    <span className="block">4 Yrs Experience IT Educator</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="no-print flex justify-center">
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setIssuedCert(null);
                  setRetakeMode(true);
                  setStep("details");
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5F6368] hover:text-[#202124] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Update Details or Retake Exam
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
