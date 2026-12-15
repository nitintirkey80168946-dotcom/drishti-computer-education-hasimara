"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Mail, Sparkles, User, X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (cfg: {
            client_id: string;
            callback: (res: { credential: string }) => void;
          }) => void;
          renderButton: (el: HTMLElement, opts: Record<string, unknown>) => void;
        };
      };
    };
  }
}

export function AuthModal() {
  const { authModalOpen, closeAuthModal, refreshSession, showToast } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  const previewHandle = name.trim()
    ? `@${name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "")}`
    : "@me";

  useEffect(() => {
    if (!authModalOpen || !googleClientId) return;
    const scriptId = "google-gsi-client";
    if (!document.getElementById(scriptId)) {
      const s = document.createElement("script");
      s.id = scriptId;
      s.src = "https://accounts.google.com/gsi/client";
      s.async = true;
      s.defer = true;
      s.onload = () => {
        const container = document.getElementById("google-btn-slot");
        if (window.google && container) {
          window.google.accounts.id.initialize({
            client_id: googleClientId,
            callback: async (response) => {
              const res = await fetch("/api/auth/session", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  credential: response.credential,
                  name: name.trim() || undefined,
                }),
              });
              if (res.ok) {
                await refreshSession();
                closeAuthModal();
                showToast("Signed in with Google (@me)!");
              }
            },
          });
          window.google.accounts.id.renderButton(container, {
            theme: "outline",
            size: "large",
            shape: "pill",
            width: 340,
          });
        }
      };
      document.body.appendChild(s);
    }
  }, [authModalOpen, googleClientId, name, refreshSession, closeAuthModal, showToast]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Sign in failed.");
        return;
      }
      await refreshSession();
      closeAuthModal();
      showToast(`Welcome ${name.trim()} (${previewHandle})! Google Flow connected.`);
    } catch {
      setError("Network error while signing in.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {authModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-md p-4"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 12 }}
            transition={{ duration: 0.25 }}
            className="relative w-full max-w-md overflow-hidden rounded-[28px] border border-black/[0.08] bg-white shadow-2xl"
          >
            <button
              type="button"
              aria-label="Close modal"
              onClick={closeAuthModal}
              className="absolute right-4 top-4 rounded-full bg-[#F5F5F7] p-2 text-[#6E6E73] hover:text-[#1D1D1F] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="p-7 sm:p-8 space-y-6">
              {/* Header */}
              <div className="text-center space-y-2">
                <div className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-3 py-1 text-[11px] font-semibold text-[#1D1D1F]">
                  <Sparkles className="h-3.5 w-3.5 text-[#0071E3]" />
                  Google Flow • <span className="text-[#0071E3] font-bold">{previewHandle}</span>
                </div>
                <h3 className="text-2xl font-semibold tracking-[-0.025em] text-[#1D1D1F]">
                  Sign in with Google
                </h3>
                <p className="text-xs text-[#6E6E73]">
                  Enter your User Name &amp; Google Account to activate your{" "}
                  <strong>@me</strong> student profile and enroll for ₹499.
                </p>
              </div>

              {googleClientId && (
                <div className="space-y-3">
                  <div id="google-btn-slot" className="flex justify-center" />
                  <div className="relative flex items-center py-1">
                    <div className="grow border-t border-black/[0.08]" />
                    <span className="mx-3 text-[11px] font-medium text-[#86868B]">
                      OR
                    </span>
                    <div className="grow border-t border-black/[0.08]" />
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#1D1D1F] mb-1.5">
                    User Name (creates your @me profile)
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3.5 h-4 w-4 text-[#86868B]" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full rounded-2xl border border-black/[0.12] bg-[#F5F5F7] py-3 pl-10 pr-4 text-sm text-[#1D1D1F] focus:border-[#0071E3] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#1D1D1F] mb-1.5">
                    Google Account Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-[#86868B]" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="yourname@gmail.com"
                      className="w-full rounded-2xl border border-black/[0.12] bg-[#F5F5F7] py-3 pl-10 pr-4 text-sm text-[#1D1D1F] focus:border-[#0071E3] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {error && (
                  <p className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-medium text-red-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#1D1D1F] hover:bg-black py-3.5 text-sm font-medium text-white shadow-sm transition-colors cursor-pointer disabled:opacity-60"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white">
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                      />
                    </svg>
                  </span>
                  {submitting
                    ? "Connecting @me Profile..."
                    : `Continue with Google as ${previewHandle}`}
                </button>
              </form>

              <div className="flex items-center gap-2 rounded-2xl bg-[#F5F5F7] px-4 py-3 text-xs text-[#6E6E73]">
                <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0" />
                <span>
                  Watch Chapter 1 Intro free. Unlock all 7 chapters &amp; 15-MCQ
                  certification for ₹499.
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
