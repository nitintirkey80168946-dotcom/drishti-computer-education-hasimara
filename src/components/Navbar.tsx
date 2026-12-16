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
  { href: "/courses", label: "Courses" },
  { href: "/courses/ai-for-office-work", label: "AI for Office Work" },
  { href: "/#instructor", label: "Nitin Sir" },
  { href: "/certificate", label: "Certification" },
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
      {/* Iconic 3-px Google Color Strip */}
      <div className="h-[3px] w-full google-bar-gradient" />

      {/* Google Material 3 Top App Bar */}
      <div className="bg-white/95 backdrop-blur-md border-b border-[#DADCE0]">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Lockup */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E8F0FE] text-[#1A73E8] border border-[#D2E3FC] transition-transform group-hover:scale-105">
              <GraduationCap className="h-5 w-5" />
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-[#FBBC04]" />
            </div>
            <div className="leading-tight">
              <span className="block text-sm sm:text-base font-semibold tracking-[-0.01em] text-[#202124]">
                Drishti Computer Education
              </span>
              <span className="block text-[11px] font-medium text-[#5F6368]">
                Hasimara • Verified IT Academy
              </span>
            </div>
          </Link>

          {/* Material Navigation Pills */}
          <nav className="hidden lg:flex items-center gap-1">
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
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#E8F0FE] text-[#1A73E8]"
                      : "text-[#5F6368] hover:bg-[#F8F9FA] hover:text-[#202124]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Account (@me Google Flow) + CTA */}
          <div className="hidden md:flex items-center gap-2.5">
            {user ? (
              <div className="flex items-center gap-2">
                {enrolled && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F4EA] px-3 py-1.5 text-xs font-semibold text-[#1E8E3E]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Enrolled
                  </span>
                )}
                <div className="flex items-center gap-2 rounded-full border border-[#DADCE0] bg-[#F8F9FA] py-1 pl-1.5 pr-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-tr from-[#1A73E8] via-[#1E8E3E] to-[#FBBC04] text-xs font-semibold text-white">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                  <div className="leading-none">
                    <span className="block text-xs font-semibold text-[#202124] max-w-[110px] truncate">
                      {meHandle}
                    </span>
                    <span className="block text-[10px] text-[#5F6368] max-w-[110px] truncate">
                      {user.email}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => void signOut()}
                  title="Sign out"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-[#5F6368] hover:bg-[#F8F9FA] hover:text-[#202124] transition-colors cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => openAuthModal()}
                className="inline-flex items-center gap-2 rounded-full border border-[#DADCE0] bg-white hover:bg-[#F8F9FA] px-4 py-2 text-sm font-medium text-[#202124] transition-colors cursor-pointer"
              >
                <Sparkles className="h-4 w-4 text-[#1A73E8]" />
                <span>Sign in @me</span>
              </button>
            )}

            <Link
              href="/courses/ai-for-office-work"
              className="rounded-full bg-[#1A73E8] hover:bg-[#1765CC] px-5 py-2 text-sm font-medium text-white shadow-xs transition-colors"
            >
              Enroll ₹499
            </Link>
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((p) => !p)}
            className="flex lg:hidden h-10 w-10 items-center justify-center rounded-full text-[#5F6368] hover:bg-[#F8F9FA] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Google Tonal Verification Banner */}
      <div className="border-b border-[#E8EAED] bg-[#F8F9FA] py-1.5 px-4 text-center text-xs text-[#5F6368]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
          <ShieldCheck className="h-3.5 w-3.5 text-[#1E8E3E] shrink-0" />
          <span>
            Verified Govt. &amp; Authorized Center from{" "}
            <a
              href="https://drishticomputereducation.com"
              target="_blank"
              rel="noreferrer"
              className="text-[#1A73E8] hover:underline font-medium"
            >
              drishticomputereducation.com
            </a>
          </span>
          <span className="hidden sm:inline text-[#DADCE0]">•</span>
          <span className="hidden sm:inline">
            Old Hasimara, Near SBI Bank, 2nd Floor Global Online Cafe
          </span>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-b border-[#DADCE0] bg-white lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-full px-4 py-2.5 text-sm font-medium text-[#202124] hover:bg-[#F8F9FA]"
                >
                  {link.label}
                  {link.href === "/certificate" && (
                    <Award className="h-4 w-4 text-[#1E8E3E]" />
                  )}
                </Link>
              ))}

              <div className="pt-3 mt-2 border-t border-[#E8EAED] space-y-2">
                {user ? (
                  <div className="flex items-center justify-between rounded-2xl bg-[#F8F9FA] p-3.5">
                    <div>
                      <p className="text-sm font-semibold text-[#202124]">
                        {user.name} ({meHandle})
                      </p>
                      <p className="text-xs text-[#5F6368]">{user.email}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        void signOut();
                        setMobileOpen(false);
                      }}
                      className="rounded-full border border-[#DADCE0] bg-white px-3.5 py-1.5 text-xs font-medium text-red-600"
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
                    className="w-full rounded-full bg-[#1A73E8] py-3 text-sm font-medium text-white"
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
