"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  CheckCircle2,
  GraduationCap,
  LogOut,
  Menu,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const NAV_LINKS = [
  { href: "/", label: "Overview" },
  { href: "/courses", label: "Store" },
  { href: "/courses/ai-for-office-work", label: "AI for Office" },
  { href: "/#instructor", label: "Nitin Sir" },
  { href: "/certificate", label: "Certificate" },
];

export function Navbar() {
  const pathname = usePathname();
  const { user, signOut, openAuthModal, isEnrolledIn } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const enrolled = isEnrolledIn("ai-for-office-work");
  const meHandle = user
    ? `@${user.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "") || "me"}`
    : "@me";

  return (
    <header className="sticky top-0 z-40 w-full no-print">
      {/* Main Apple Frosted Glass Bar */}
      <div className="apple-glass border-b border-black/[0.08]">
        <div className="mx-auto flex h-12 sm:h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          {/* Minimal Apple-like Brand Mark */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1D1D1F] text-white transition-transform group-hover:scale-105">
              <GraduationCap className="h-4 w-4" />
            </span>
            <span className="text-xs sm:text-sm font-semibold tracking-[-0.02em] text-[#1D1D1F]">
              Drishti Computer Education{" "}
              <span className="hidden sm:inline text-[#6E6E73] font-normal">
                Hasimara
              </span>
            </span>
          </Link>

          {/* Centered Single-Row Apple Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : link.href.startsWith("/#")
                    ? false
                    : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs font-normal tracking-[-0.01em] transition-colors ${
                    active
                      ? "text-[#1D1D1F] font-semibold"
                      : "text-[#1D1D1F]/75 hover:text-[#1D1D1F]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Account (@me Google Flow) + Buy Pill */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-2">
                {enrolled && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#16A34A]/10 px-2.5 py-1 text-[11px] font-semibold text-[#16A34A]">
                    <CheckCircle2 className="h-3 w-3" />
                    Pro
                  </span>
                )}
                <div className="flex items-center gap-1.5 rounded-full bg-[#F5F5F7] border border-black/[0.06] px-2.5 py-1">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-tr from-[#0071E3] via-[#16A34A] to-[#FACC15] text-[10px] font-bold text-white">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                  <span className="text-xs font-semibold text-[#1D1D1F] max-w-[110px] truncate">
                    {meHandle}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => void signOut()}
                  title="Sign out"
                  className="flex h-7 w-7 items-center justify-center rounded-full text-[#6E6E73] hover:bg-[#F5F5F7] hover:text-[#1D1D1F] transition-colors cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => openAuthModal()}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] px-3 py-1.5 text-xs font-medium text-[#1D1D1F] transition-colors cursor-pointer"
              >
                <Sparkles className="h-3 w-3 text-[#0071E3]" />
                <span>Sign in @me</span>
              </button>
            )}

            <Link
              href="/courses/ai-for-office-work"
              className="rounded-full bg-[#0071E3] hover:bg-[#0077ED] px-3.5 py-1.5 text-xs font-medium text-white transition-colors"
            >
              Enroll ₹499
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((p) => !p)}
            className="flex md:hidden h-9 w-9 items-center justify-center rounded-full text-[#1D1D1F] hover:bg-[#F5F5F7] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Slim Apple-style Announcement Ribbon */}
      <div className="border-b border-black/[0.06] bg-[#F5F5F7] py-1.5 px-4 text-center text-[11px] text-[#1D1D1F]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
          <ShieldCheck className="h-3.5 w-3.5 text-[#16A34A] shrink-0" />
          <span>
            Verified Govt. &amp; Authorized Center via{" "}
            <a
              href="https://drishticomputereducation.com"
              target="_blank"
              rel="noreferrer"
              className="text-[#0071E3] hover:underline font-medium"
            >
              drishticomputereducation.com
            </a>
          </span>
          <span className="hidden sm:inline text-[#86868B]">•</span>
          <span className="hidden sm:inline text-[#6E6E73]">
            Old Hasimara, Near SBI Bank, 2nd Floor Global Online Cafe
          </span>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-b border-black/[0.08] bg-white md:hidden"
          >
            <div className="space-y-1 px-6 py-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border-b border-black/[0.05] py-3 text-base font-medium text-[#1D1D1F]"
                >
                  {link.label}
                  {link.href === "/certificate" && (
                    <Award className="h-4 w-4 text-[#16A34A]" />
                  )}
                </Link>
              ))}

              <div className="pt-4 space-y-2.5">
                {user ? (
                  <div className="flex items-center justify-between rounded-2xl bg-[#F5F5F7] p-3.5">
                    <div>
                      <p className="text-sm font-semibold text-[#1D1D1F]">
                        {user.name} ({meHandle})
                      </p>
                      <p className="text-xs text-[#6E6E73]">{user.email}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        void signOut();
                        setMobileOpen(false);
                      }}
                      className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-red-600 border border-black/10"
                    >
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      openAuthModal();
                    }}
                    className="w-full rounded-full bg-[#0071E3] py-3 text-sm font-medium text-white"
                  >
                    Sign In with Google (@me)
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
