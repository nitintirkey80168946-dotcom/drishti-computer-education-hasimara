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
        <div className="mx-auto max-w-xl rounded-[28px] border border-black/[0.08] bg-[#F5F5F7] p-7 sm:p-10 space-y-6 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#0071E3] shadow-sm">
            <Lock className="h-6 w-6" />
          </div>

          <div className="space-y-2">
            <span className="inline-block rounded-full bg-[#FACC15] px-3 py-1 text-[11px] font-bold text-[#1D1D1F]">
              Certification Portal
            </span>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#1D1D1F]">
              Complete Course Steps First
            </h1>
            <p className="text-sm text-[#6E6E73]">
              Finish these steps to unlock your student certification form &amp; 15-MCQ exam.
            </p>
          </div>

          <div className="space-y-3 text-left">
            <div className="flex items-center justify-between rounded-2xl bg-white p-4 border border-black/[0.05]">
              <div className="flex items-center gap-3">
                <CheckCircle2
                  className={`h-5 w-5 ${user ? "text-[#16A34A]" : "text-[#D2D2D7]"}`}
                />
                <div>
                  <p className="text-sm font-semibold text-[#1D1D1F]">
                    1. Google (@me) Sign-In
                  </p>
                  <p className="text-xs text-[#6E6E73]">
                    {user ? `Signed in as ${user.name}` : "Sign in to link your profile"}
                  </p>
                </div>
              </div>
              {!user && (
                <button
                  type="button"
                  onClick={() => openAuthModal(course.id)}
                  className="rounded-full bg-[#0071E3] px-4 py-1.5 text-xs font-medium text-white cursor-pointer"
                >
                  Sign In
                </button>
              )}
            </div>

            <div className="flex items-center justify-between rounded-2xl bg-white p-4 border border-black/[0.05]">
              <div className="flex items-center gap-3">
                <CheckCircle2
                  className={`h-5 w-5 ${enrolled ? "text-[#16A34A]" : "text-[#D2D2D7]"}`}
                />
                <div>
                  <p className="text-sm font-semibold text-[#1D1D1F]">
                    2. Unlock Course (₹499 Razorpay)
                  </p>
                  <p className="text-xs text-[#6E6E73]">
                    {enrolled ? "Unlocked" : "One-time fee for all 7 chapters"}
                  </p>
                </div>
              </div>
              {user && !enrolled && (
                <button
                  type="button"
                  onClick={() => void startEnrollmentCheckout(course.id)}
                  className="rounded-full bg-[#16A34A] px-4 py-1.5 text-xs font-medium text-white cursor-pointer"
                >
                  Pay ₹499
                </button>
              )}
            </div>

            <div className="flex items-center justify-between rounded-2xl bg-white p-4 border border-black/[0.05]">
              <div className="flex items-center gap-3">
                <CheckCircle2
                  className={`h-5 w-5 ${
                    allChaptersDone ? "text-[#16A34A]" : "text-[#D2D2D7]"
                  }`}
                />
                <div>
                  <p className="text-sm font-semibold text-[#1D1D1F]">
                    3. Complete All 7 Chapters
                  </p>
                  <p className="text-xs text-[#6E6E73]">
                    {completedChapters.length}/{course.chapters.length} completed
                  </p>
                </div>
              </div>
              {enrolled && !allChaptersDone && (
                <div className="flex items-center gap-2">
                  <Link
                    href="/courses/ai-for-office-work"
                    className="rounded-full bg-[#F5F5F7] px-3 py-1.5 text-xs font-medium text-[#1D1D1F]"
                  >
                    Watch
                  </Link>
                  <button
                    type="button"
                    onClick={() => void completeAllChapters(course.id)}
                    className="rounded-full bg-[#FACC15] px-3 py-1.5 text-xs font-semibold text-[#1D1D1F] cursor-pointer"
                  >
                    Mark Done
                  </button>
                </div>
              )}
            </div>
          </div>

          <Link
            href="/courses/ai-for-office-work"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0071E3] hover:underline"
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
    <div className="min-h-screen bg-[#F5F5F7] py-12 sm:py-16 px-4">
      <div className="mx-auto max-w-4xl space-y-8">
        {/* Header */}
        <div className="no-print text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-black/[0.08] px-3.5 py-1 text-xs font-semibold text-[#1D1D1F]">
            <Award className="h-3.5 w-3.5 text-[#16A34A]" />
            Drishti Computer Education Hasimara
          </span>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#1D1D1F]">
            {activeStep === "details" && "Certification Details."}
            {activeStep === "mcq" && "15-Question MCQ Exam."}
            {activeStep === "result" && "Certificate Issued."}
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {[
              { id: "details", label: "1. Student Details" },
              { id: "mcq", label: "2. 15-MCQ Exam" },
              { id: "result", label: "3. WhatsApp & Email" },
            ].map((s) => (
              <span
                key={s.id}
                className={`rounded-full px-3.5 py-1 text-xs font-medium ${
                  activeStep === s.id
                    ? "bg-[#1D1D1F] text-white"
                    : "bg-white text-[#6E6E73]"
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
            className="rounded-[28px] border border-black/[0.06] bg-white p-6 sm:p-10 shadow-sm space-y-6"
          >
            <div className="flex items-center gap-3 pb-4 border-b border-black/[0.06]">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5F5F7] text-[#0071E3]">
                <User className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#1D1D1F]">
                  Student Certification Details
                </h2>
                <p className="text-xs text-[#6E6E73]">
                  Printed on your certificate and sent to your WhatsApp &amp; Email.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-medium text-[#1D1D1F] mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={effectiveFullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-2xl border border-black/[0.1] bg-[#F5F5F7] px-4 py-3 text-sm text-[#1D1D1F] focus:border-[#0071E3] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1D1D1F] mb-1.5">
                  Father&apos;s Name *
                </label>
                <input
                  type="text"
                  required
                  value={fatherName}
                  onChange={(e) => setFatherName(e.target.value)}
                  placeholder="Enter father's name"
                  className="w-full rounded-2xl border border-black/[0.1] bg-[#F5F5F7] px-4 py-3 text-sm text-[#1D1D1F] focus:border-[#0071E3] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1D1D1F] mb-1.5">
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
                  className="w-full rounded-2xl border border-black/[0.1] bg-[#F5F5F7] px-4 py-3 text-sm font-mono text-[#1D1D1F] focus:border-[#0071E3] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1D1D1F] mb-1.5">
                  WhatsApp No *
                </label>
                <input
                  type="tel"
                  required
                  inputMode="numeric"
                  value={whatsappNo}
                  onChange={(e) => setWhatsappNo(e.target.value)}
                  placeholder="10-digit WhatsApp number"
                  className="w-full rounded-2xl border border-black/[0.1] bg-[#F5F5F7] px-4 py-3 text-sm font-mono text-[#1D1D1F] focus:border-[#0071E3] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[#1D1D1F] mb-1.5">
                  Email / Mail ID *
                </label>
                <input
                  type="email"
                  required
                  value={effectiveEmail}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@gmail.com"
                  className="w-full rounded-2xl border border-black/[0.1] bg-[#F5F5F7] px-4 py-3 text-sm text-[#1D1D1F] focus:border-[#0071E3] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {error && (
              <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <p className="text-xs text-[#6E6E73]">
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
            <div className="sticky top-24 z-20 flex flex-wrap items-center justify-between gap-3 rounded-full apple-glass border border-black/[0.08] px-5 py-3 shadow-sm">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1D1D1F]">
                <ClipboardCheck className="h-4 w-4 text-[#0071E3]" />
                <span>
                  Answered {answeredCount} of {COURSE_MCQ_QUESTIONS.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setStep("details")}
                className="text-xs font-medium text-[#0071E3] hover:underline cursor-pointer"
              >
                Edit Details
              </button>
            </div>

            {failedResult && (
              <div className="rounded-2xl border border-amber-300 bg-[#FACC15]/20 p-5 text-sm text-[#1D1D1F] space-y-1">
                <p className="font-semibold">
                  Score: {failedResult.score}/{failedResult.totalQuestions}
                </p>
                <p className="text-xs text-[#424245]">{failedResult.message}</p>
              </div>
            )}

            <div className="space-y-4">
              {COURSE_MCQ_QUESTIONS.map((q, qIndex) => {
                const selected = answers[q.id];
                return (
                  <div
                    key={q.id}
                    className="rounded-[24px] border border-black/[0.06] bg-white p-6 space-y-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#F5F5F7] px-3 py-1 text-[11px] font-semibold text-[#0071E3]">
                        Q{qIndex + 1}/15 • {q.module}
                      </span>
                      {selected !== undefined && (
                        <span className="text-xs font-medium text-[#16A34A]">
                          Selected ✓
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-semibold text-[#1D1D1F] leading-snug">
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
                                ? "border-[#0071E3] bg-[#0071E3]/[0.06] text-[#1D1D1F] font-semibold"
                                : "border-black/[0.06] bg-[#F5F5F7] text-[#424245] hover:bg-[#E8E8ED]"
                            }`}
                          >
                            <span
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                                isPicked
                                  ? "bg-[#0071E3] text-white"
                                  : "bg-white text-[#6E6E73]"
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
              <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-[24px] border border-black/[0.06] bg-white p-6">
              <p className="text-xs text-[#6E6E73]">
                Certificate will be dispatched to <strong>{whatsappNo}</strong> &amp;{" "}
                <strong>{effectiveEmail}</strong>.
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
              <div className="rounded-[24px] border border-[#16A34A]/20 bg-white p-6 space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#1D1D1F]">
                  <MessageCircle className="h-5 w-5 text-[#16A34A]" />
                  WhatsApp Dispatch ({activeCert.whatsappNo})
                </div>
                <p className="text-xs text-[#6E6E73]">
                  {activeCert.whatsappDispatch.detail}
                </p>
                <a
                  href={activeCert.whatsappDispatch.waLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#15803D]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send on WhatsApp
                </a>
              </div>

              <div className="rounded-[24px] border border-[#0071E3]/20 bg-white p-6 space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#1D1D1F]">
                  <Mail className="h-5 w-5 text-[#0071E3]" />
                  Email Dispatch ({activeCert.email})
                </div>
                <p className="text-xs text-[#6E6E73]">
                  {activeCert.emailDispatch.detail}
                </p>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#0077ED] cursor-pointer"
                >
                  <Printer className="h-4 w-4" />
                  Print / Save PDF
                </button>
              </div>
            </div>

            {/* Certificate */}
            <div className="print-only-certificate relative overflow-hidden rounded-[28px] border-4 border-[#0071E3] bg-white p-7 sm:p-12 shadow-xl">
              <div className="absolute top-0 left-0 right-0 h-2.5 bg-gradient-to-r from-[#0071E3] via-[#FACC15] to-[#16A34A]" />
              <div className="absolute bottom-0 left-0 right-0 h-2.5 bg-gradient-to-r from-[#16A34A] via-[#FACC15] to-[#0071E3]" />

              <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-4 py-1 text-xs font-semibold text-[#1D1D1F]">
                  <ShieldCheck className="h-4 w-4 text-[#16A34A]" />
                  VERIFIED GOVT. &amp; AUTHORIZED • {BRAND_INFO.officialDomain}
                </div>

                <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#1D1D1F]">
                  {BRAND_INFO.name}
                </h2>
                <p className="text-xs sm:text-sm text-[#6E6E73]">
                  {BRAND_INFO.address}
                </p>

                <div className="py-2">
                  <span className="inline-block border-y border-[#FACC15] px-6 py-1.5 text-sm sm:text-base font-semibold uppercase tracking-widest text-[#1D1D1F]">
                    Certificate of Completion
                  </span>
                </div>

                <p className="text-sm text-[#6E6E73]">This is proudly awarded to</p>

                <p className="text-2xl sm:text-4xl font-semibold text-[#1D1D1F]">
                  {activeCert.fullName}
                </p>
                <p className="text-sm text-[#6E6E73]">
                  S/O, D/O <strong className="text-[#1D1D1F]">{activeCert.fatherName}</strong>{" "}
                  • Aadhar: <span className="font-mono">{activeCert.aadharNo}</span>
                </p>

                <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#424245] leading-relaxed pt-2">
                  for completing all 7 recorded chapters and passing the 15-MCQ exam with{" "}
                  <strong className="text-[#16A34A]">
                    {activeCert.score}/{activeCert.totalQuestions}
                  </strong>{" "}
                  in <strong className="text-[#0071E3]">{activeCert.courseTitle}</strong>.
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-black/[0.08] pt-6 text-xs text-[#6E6E73]">
                  <div className="text-left">
                    <span className="block text-[10px] uppercase tracking-wider">
                      Certificate ID
                    </span>
                    <span className="font-mono text-sm font-semibold text-[#1D1D1F]">
                      {activeCert.certificateId}
                    </span>
                  </div>

                  <div className="text-center">
                    <span className="block text-[10px] uppercase tracking-wider">
                      Issued Date
                    </span>
                    <span className="text-sm font-semibold text-[#1D1D1F]">
                      {new Date(activeCert.issuedAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="block text-sm font-semibold text-[#1D1D1F]">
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
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6E6E73] hover:text-[#1D1D1F] cursor-pointer"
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
