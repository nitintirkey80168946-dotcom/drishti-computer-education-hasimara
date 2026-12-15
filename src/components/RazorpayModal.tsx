"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  Lock,
  ShieldCheck,
  X,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export function RazorpayModal() {
  const { sandboxOrder, closeSandboxModal, completeSandboxPayment } = useAuth();
  const [paymentIdInput, setPaymentIdInput] = useState("");
  const [openedLink, setOpenedLink] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleOpenLink = () => {
    if (!sandboxOrder) return;
    setOpenedLink(true);
    window.open(sandboxOrder.paymentLink, "_blank", "noopener,noreferrer");
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (paymentIdInput.trim().length < 4) {
      setError(
        "Please complete payment on Razorpay and enter your Payment ID / Transaction Ref (min 4 chars)."
      );
      return;
    }
    setProcessing(true);
    try {
      const ok = await completeSandboxPayment(paymentIdInput.trim());
      if (ok) {
        setPaymentIdInput("");
        setOpenedLink(false);
      }
    } finally {
      setProcessing(false);
    }
  };

  return (
    <AnimatePresence>
      {sandboxOrder && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-md p-4"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 12 }}
            className="relative w-full max-w-md overflow-hidden rounded-[28px] border border-black/[0.08] bg-white shadow-2xl"
          >
            <div className="bg-[#1D1D1F] px-7 py-6 text-white">
              <button
                type="button"
                aria-label="Close payment"
                onClick={closeSandboxModal}
                className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="flex items-center justify-between pr-8">
                <div>
                  <span className="inline-block rounded-full bg-[#FACC15] px-2.5 py-0.5 text-[10px] font-bold text-[#1D1D1F] uppercase">
                    Official Razorpay Payment
                  </span>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight">
                    Drishti Computer Education
                  </h3>
                  <p className="text-xs text-[#A1A1A6]">{sandboxOrder.courseTitle}</p>
                </div>
                <div className="text-right">
                  <span className="block text-2xl font-semibold text-[#FACC15]">
                    ₹{(sandboxOrder.amount / 100).toFixed(0)}
                  </span>
                  <span className="text-[10px] text-[#A1A1A6]">One-Time</span>
                </div>
              </div>
            </div>

            <div className="p-7 space-y-5">
              <div className="rounded-2xl bg-[#F5F5F7] p-3.5 text-xs text-[#6E6E73] flex items-center justify-between">
                <div>
                  <span className="block font-semibold text-[#1D1D1F]">
                    {sandboxOrder.studentName}
                  </span>
                  <span>{sandboxOrder.studentEmail}</span>
                </div>
                <span className="rounded-full bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-[#0071E3]">
                  ₹499
                </span>
              </div>

              {/* Step 1: Open Official Razorpay Payment Link */}
              <div className="space-y-2.5 rounded-2xl border border-[#0071E3]/20 bg-[#0071E3]/[0.04] p-4">
                <p className="text-xs font-semibold text-[#1D1D1F]">
                  Step 1 — Pay ₹499 via Official Razorpay Link
                </p>
                <p className="text-[11px] text-[#6E6E73]">
                  Use the same email (<strong>{sandboxOrder.studentEmail}</strong>) on
                  Razorpay so your payment syncs cleanly.
                </p>
                <button
                  type="button"
                  onClick={handleOpenLink}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0071E3] hover:bg-[#0077ED] py-3 text-sm font-medium text-white shadow-sm transition-colors cursor-pointer"
                >
                  Pay ₹499 on Razorpay
                  <ExternalLink className="h-4 w-4" />
                </button>
                <p className="text-center font-mono text-[11px] text-[#6E6E73]">
                  {sandboxOrder.paymentLink}
                </p>
              </div>

              {/* Step 2: Enter Payment ID / Ref to Unlock */}
              <form onSubmit={handleVerify} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-[#1D1D1F] mb-1.5">
                    Step 2 — Enter Razorpay Payment ID / UTR Ref
                  </label>
                  <input
                    type="text"
                    required
                    value={paymentIdInput}
                    onChange={(e) => setPaymentIdInput(e.target.value)}
                    placeholder="e.g. pay_Q2x8AbCdEf123 or UTR number"
                    className="w-full rounded-2xl border border-black/[0.12] bg-[#F5F5F7] px-4 py-3 text-sm font-mono text-[#1D1D1F] focus:border-[#0071E3] focus:bg-white focus:outline-none"
                  />
                </div>

                {openedLink && (
                  <p className="text-[11px] text-[#16A34A] font-medium">
                    ✓ Razorpay link opened. Paste your Payment ID from the confirmation
                    screen or SMS/Email receipt above.
                  </p>
                )}

                {error && (
                  <p className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-medium text-red-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={processing}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#16A34A] hover:bg-[#15803D] py-3.5 text-sm font-medium text-white shadow-sm transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Lock className="h-4 w-4" />
                  {processing
                    ? "Verifying & Syncing to Google Sheets..."
                    : "Verify Payment & Unlock Course"}
                </button>
              </form>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#86868B]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#16A34A]" />
                <span>
                  <CheckCircle2 className="inline h-3 w-3 text-[#16A34A] mr-0.5" />
                  Auto-recorded in Students Google Sheet
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
