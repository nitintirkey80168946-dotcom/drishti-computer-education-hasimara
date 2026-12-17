"use client";

import React from "react";
import Link from "next/link";
import { ExternalLink, GraduationCap, MapPin, ShieldCheck } from "lucide-react";
import { BRAND_INFO } from "@/data/courses";

export function Footer() {
  return (
    <footer className="bg-[#F8F9FA] text-[#5F6368] border-t border-[#DADCE0] no-print">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 pb-10 border-b border-[#DADCE0]">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E8F0FE] text-[#1A73E8]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-[#202124]">
                  {BRAND_INFO.name}
                </h3>
                <p className="text-xs text-[#1E8E3E] font-medium">
                  Verified Govt. &amp; Authorized Training Center
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed max-w-md">
              Practical chapter-wise AI &amp; Office skills training designed by{" "}
              <strong className="text-[#202124]">Nitin Tirkey (Nitin Sir)</strong>.
              Start Chapter 1 free, unlock full access for ₹499 via Razorpay, and
              receive your verified certificate on WhatsApp &amp; Email.
            </p>

            <a
              href={BRAND_INFO.officialSite}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#CEEAD6] bg-[#E6F4EA] px-4 py-1.5 text-xs font-medium text-[#1E8E3E] hover:bg-[#CEEAD6]/60 transition-colors"
            >
              <ShieldCheck className="h-4 w-4" />
              Verified via {BRAND_INFO.officialDomain}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          <div className="md:col-span-2 space-y-3 text-sm">
            <h4 className="font-semibold text-[#202124]">Courses</h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/courses" className="hover:text-[#1A73E8]">
                  All Courses
                </Link>
              </li>
              <li>
                <Link
                  href="/courses/ai-for-office-work"
                  className="hover:text-[#1A73E8]"
                >
                  AI for Office Work
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-[#1A73E8]">
                  AI for Business
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3 text-sm">
            <h4 className="font-semibold text-[#202124]">Portal</h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/certificate" className="hover:text-[#1A73E8]">
                  15-MCQ Exam
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#1A73E8]">
                  Google Sheets Admin
                </Link>
              </li>
              <li>
                <Link href="/#instructor" className="hover:text-[#1A73E8]">
                  About Nitin Sir
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3 text-sm">
            <h4 className="font-semibold text-[#202124]">Hasimara Center</h4>
            <p className="flex items-start gap-2 leading-relaxed">
              <MapPin className="h-4 w-4 text-[#1A73E8] shrink-0 mt-0.5" />
              <span>
                {BRAND_INFO.address}
                <br />
                {BRAND_INFO.city}
              </span>
            </p>
            <div className="flex flex-wrap gap-2 pt-1 text-xs">
              <a
                href={BRAND_INFO.instructor.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[#DADCE0] bg-white px-3 py-1 font-medium text-[#202124] hover:text-[#1A73E8]"
              >
                Instagram
              </a>
              <a
                href={BRAND_INFO.instructor.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[#DADCE0] bg-white px-3 py-1 font-medium text-[#202124] hover:text-[#1A73E8]"
              >
                Facebook
              </a>
              <a
                href={BRAND_INFO.instructor.socials.youtube}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[#DADCE0] bg-white px-3 py-1 font-medium text-[#202124] hover:text-[#1A73E8]"
              >
                YouTube
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© 2026 {BRAND_INFO.name}. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#1A73E8]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FBBC04]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#1E8E3E]" />
            <span className="font-medium text-[#202124] ml-1">
              Designed in Google Material 3
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
