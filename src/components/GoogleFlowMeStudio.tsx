"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FileSpreadsheet,
  FileText,
  Mail,
  Presentation,
  Sparkles,
  Terminal,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const FLOW_PRESETS = [
  {
    id: "word",
    label: "Word Docx",
    icon: FileText,
    prompt: "@me draft an official circular for Hasimara branch staff in clean Word Docx format",
    outputTitle: "Generated Smart Word Document (.docx)",
    lines: [
      "Subject: Revised Digital Training Schedule — Drishti Computer Education Hasimara",
      "Formatted with Google-clean Heading Styles, Letterhead & Mail-Merge fields.",
      "Ready to export as Print-Ready PDF in seconds.",
    ],
    tonalBg: "bg-[#E8F0FE] border-[#D2E3FC]",
    accent: "text-[#1A73E8]",
  },
  {
    id: "excel",
    label: "Excel Sheets",
    icon: FileSpreadsheet,
    prompt: "@me build a monthly fee & attendance Pivot summary with XLOOKUP + SUMIFS",
    outputTitle: "Generated Excel Formula & Pivot Summary",
    lines: [
      '=SUMIFS(Fees!D2:D250, Fees!B2:B250, "AI Office", Fees!E2:E250, "Paid")',
      '=XLOOKUP(A2, Students!A:A, Students!C:C, "Not Enrolled")',
      "Cleaned 240 rows • Preserved 12-digit Aadhar & WhatsApp numbers cleanly.",
    ],
    tonalBg: "bg-[#E6F4EA] border-[#CEEAD6]",
    accent: "text-[#1E8E3E]",
  },
  {
    id: "ppt",
    label: "PowerPoint",
    icon: Presentation,
    prompt: "@me turn quarterly office metrics into a 10-slide executive presentation",
    outputTitle: "Generated 10-Slide Executive Deck (.pptx)",
    lines: [
      "Applied Slide Master in White, Google Blue, Yellow & Green palette.",
      "Auto-structured concise bullet hierarchy + KPI summary charts.",
      "Morph transition & speaker notes ready for presentation.",
    ],
    tonalBg: "bg-[#FEF7E0] border-[#FEEFC3]",
    accent: "text-[#B06000]",
  },
  {
    id: "mail",
    label: "Mailing & Export",
    icon: Mail,
    prompt: "@me send bulk client update via BCC and export clean UTF-8 CSV report",
    outputTitle: "Automated Mailing & UTF-8 CSV Export",
    lines: [
      "Polite executive email drafted with BCC privacy & attachment check.",
      "Exported clean UTF-8 CSV compatible with Google Sheets, Tally & Govt. portals.",
      "Zero corrupted phone numbers or leading zeros.",
    ],
    tonalBg: "bg-[#E8F0FE] border-[#D2E3FC]",
    accent: "text-[#1A73E8]",
  },
];

export function GoogleFlowMeStudio() {
  const { user, openAuthModal } = useAuth();
  const [selectedId, setSelectedId] = useState("word");
  const active = FLOW_PRESETS.find((p) => p.id === selectedId) || FLOW_PRESETS[0];

  const handleTag = user
    ? `@${user.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "") || "me"}`
    : "@me";

  return (
    <div className="mx-auto max-w-4xl rounded-[28px] border border-[#DADCE0] bg-white p-5 sm:p-8 text-left shadow-lg">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8EAED] pb-4">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0F4F9] px-3.5 py-1.5 text-xs font-semibold text-[#202124]">
            <Sparkles className="h-3.5 w-3.5 text-[#1A73E8]" />
            Google Flow <span className="text-[#1A73E8]">@me</span> Prompt Studio
          </span>
          <span className="text-xs text-[#5F6368] hidden sm:inline">
            Interactive Office Automation Preview
          </span>
        </div>

        <button
          type="button"
          onClick={() => openAuthModal()}
          className="rounded-full border border-[#DADCE0] bg-[#F8F9FA] hover:bg-[#E8F0FE] hover:text-[#1A73E8] px-3.5 py-1.5 text-xs font-medium text-[#202124] transition-colors cursor-pointer"
        >
          {user ? `Signed in: ${handleTag}` : "Personalize @me"}
        </button>
      </div>

      {/* Gemini/Google Flow Prompt Input Bar */}
      <div className="mt-4 rounded-2xl bg-[#F0F4F9] border border-[#D2E3FC] p-4">
        <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#1A73E8] via-[#1E8E3E] to-[#FBBC04] px-3.5 py-1 font-semibold text-white shadow-xs">
            {handleTag}
          </span>
          <span className="text-[#202124] font-mono text-xs sm:text-sm">
            {active.prompt.replace("@me ", "")}
          </span>
        </div>
      </div>

      {/* Material Filter Chips */}
      <div className="mt-4 flex flex-wrap gap-2">
        {FLOW_PRESETS.map((preset) => {
          const Icon = preset.icon;
          const isSelected = preset.id === active.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => setSelectedId(preset.id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                isSelected
                  ? "bg-[#1A73E8] text-white shadow-xs"
                  : "border border-[#DADCE0] bg-white text-[#5F6368] hover:bg-[#F8F9FA] hover:text-[#202124]"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {preset.label}
            </button>
          );
        })}
      </div>

      {/* Live Output Card */}
      <div className={`mt-5 rounded-2xl border p-5 transition-colors ${active.tonalBg}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id + handleTag}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="space-y-2.5"
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
              <Terminal className="h-4 w-4 text-[#1E8E3E]" />
              <span className={active.accent}>{active.outputTitle}</span>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-[#202124]">
              {active.lines.map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-[#1E8E3E] shrink-0" />
                  <span className="font-mono text-xs sm:text-[13px]">{line}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
