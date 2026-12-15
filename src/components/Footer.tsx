"use client";

import React from "react";
import Link from "next/link";
import { ExternalLink, MapPin, ShieldCheck } from "lucide-react";
import { BRAND_INFO } from "@/data/courses";

export function Footer() {
  return (
    <footer className="bg-[#F5F5F7] text-[#6E6E73] border-t border-black/[0.06] no-print">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {/* Apple-style Footnote Disclosures */}
        <div className="border-b border-black/[0.08] pb-6 text-[12px] leading-relaxed space-y-2">
          <p>
            1. <strong>Free Introduction Preview:</strong> Chapter 1 of{" "}
            <em>AI for Office Work</em> is available free of cost to all visitors. Chapters 2–7
            unlock instantly upon a one-time payment of ₹499 via Razorpay after Google
            Account &amp; User Name sign-in.
          </p>
          <p>
            2. <strong>Certification &amp; Verification:</strong> Issued upon completing all
            chapters, submitting student details (Full Name, Father&apos;s Name, Aadhar No,
            WhatsApp No, Email), and passing the 15-question MCQ exam. Verified through{" "}
            <a
              href={BRAND_INFO.officialSite}
              target="_blank"
              rel="noreferrer"
              className="text-[#1D1D1F] underline"
            >
              {BRAND_INFO.officialDomain}
            </a>
            .
          </p>
        </div>

        {/* Multi-column Directory */}
        <div className="grid grid-cols-1 gap-8 py-8 sm:grid-cols-2 md:grid-cols-4 text-[12px]">
          <div className="space-y-2.5">
            <h4 className="font-semibold text-[#1D1D1F]">Courses</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/courses" className="hover:underline text-[#424245]">
                  All Recorded Courses
                </Link>
              </li>
              <li>
                <Link
                  href="/courses/ai-for-office-work"
                  className="hover:underline text-[#424245]"
                >
                  AI for Office Work (₹499)
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:underline text-[#424245]">
                  AI for Business (Coming Soon)
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-semibold text-[#1D1D1F]">Student Portal</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/certificate" className="hover:underline text-[#424245]">
                  15-MCQ Certification Exam
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:underline text-[#424245]">
                  Admin &amp; Google Sheets
                </Link>
              </li>
              <li>
                <Link
                  href="/courses/ai-for-office-work"
                  className="hover:underline text-[#424245]"
                >
                  Watch Free Intro Video
                </Link>
              </li>
              <li>
                <a
                  href={BRAND_INFO.officialSite}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:underline text-[#0071E3]"
                >
                  {BRAND_INFO.officialDomain}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-semibold text-[#1D1D1F]">Lead Instructor</h4>
            <ul className="space-y-2 text-[#424245]">
              <li className="font-medium text-[#1D1D1F]">Nitin Tirkey (Nitin Sir)</li>
              <li>4 Years Experience IT Educator</li>
              <li>AI, Computer Apps &amp; UI/UX</li>
              <li>Graphic &amp; Web Developer</li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-semibold text-[#1D1D1F]">Hasimara Campus</h4>
            <p className="flex items-start gap-1.5 text-[#424245] leading-relaxed">
              <MapPin className="h-3.5 w-3.5 text-[#0071E3] shrink-0 mt-0.5" />
              <span>
                {BRAND_INFO.address}, {BRAND_INFO.city}
              </span>
            </p>
            <p className="flex items-center gap-1.5 text-[#16A34A] font-medium">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
              Govt. Verified Institute
            </p>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-black/[0.08] pt-5 text-[12px]">
          <p>Copyright © 2026 {BRAND_INFO.name}. All rights reserved.</p>
          <div className="flex items-center gap-2 text-[#424245]">
            <span className="h-2 w-2 rounded-full bg-[#0071E3]" />
            <span className="h-2 w-2 rounded-full bg-[#FACC15]" />
            <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
            <span>Hasimara • India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
