"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileSpreadsheet, FileText, Mail, Presentation, Sparkles, Terminal } from "lucide-react";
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
      "Formatted with Heading Styles, Official Letterhead & Auto Mail-Merge fields.",
      "Ready to export as Print-Ready PDF in 4 seconds.",
    ],
    accent: "text-[#0071E3]",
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
    accent: "text-[#16A34A]",
  },
  {
    id: "ppt",
    label: "PowerPoint",
    icon: Presentation,
    prompt: "@me turn quarterly office metrics into a 10-slide executive presentation",
    outputTitle: "Generated 10-Slide Executive Deck (.pptx)",
    lines: [
      "Applied Slide Master in White, Blue, Yellow & Green palette.",
      "Auto-structured 6x6 bullet hierarchy + KPI summary charts.",
      "Morph transition & speaker notes ready for presentation.",
    ],
    accent: "text-[#FACC15]",
  },
  {
    id: "mail",
    label: "Mailing & Export",
    icon: Mail,
    prompt: "@me send bulk client update via BCC and export clean UTF-8 CSV report",
    outputTitle: "Automated Mailing & UTF-8 CSV Export",
    lines: [
      "Polite executive email drafted with BCC privacy & attachment check.",
      "Exported clean UTF-8 CSV compatible with Tally, Excel & Govt. portals.",
      "Zero corrupted phone numbers or leading zeros.",
    ],
    accent: "text-[#0071E3]",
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
    <div className="mx-auto max-w-4xl rounded-[28px] border border-white/15 bg-[#1D1D1F] p-5 sm:p-7 text-left shadow-2xl">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#F5F5F7]">
            <Sparkles className="h-3.5 w-3.5 text-[#FACC15]" />
            Google Flow <span className="text-[#0071E3] font-bold">@me</span> Workspace
          </span>
          <span className="text-xs text-[#86868B] hidden sm:inline">
            Personalized Office AI Preview
          </span>
        </div>

        <button
          type="button"
          onClick={() => openAuthModal()}
          className="rounded-full bg-white/10 hover:bg-white/20 px-3 py-1 text-xs font-medium text-[#F5F5F7] transition-colors cursor-pointer"
        >
          {user ? `Active: ${handleTag}` : "Personalize @me ›"}
        </button>
      </div>

      {/* Prompt Input Bar */}
      <div className="mt-4 rounded-2xl bg-black/60 border border-white/10 p-3.5 sm:p-4">
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0071E3] via-[#16A34A] to-[#FACC15] px-3 py-1 font-bold text-white shadow-sm">
            {handleTag}
          </span>
          <span className="text-[#F5F5F7] font-mono text-xs sm:text-sm">
            {active.prompt.replace("@me ", "")}
          </span>
        </div>
      </div>

      {/* Preset Chips */}
      <div className="mt-4 flex flex-wrap gap-2">
        {FLOW_PRESETS.map((preset) => {
          const Icon = preset.icon;
          const isSelected = preset.id === active.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => setSelectedId(preset.id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                isSelected
                  ? "bg-white text-[#1D1D1F] font-semibold"
                  : "bg-white/10 text-[#A1A1A6] hover:bg-white/15 hover:text-white"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {preset.label}
            </button>
          );
        })}
      </div>

      {/* Live Output Preview */}
      <div className="mt-5 rounded-2xl border border-white/10 bg-black/50 p-4 sm:p-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id + handleTag}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="space-y-2.5"
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#86868B]">
              <Terminal className="h-3.5 w-3.5 text-[#16A34A]" />
              <span className={active.accent}>{active.outputTitle}</span>
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#E5E5EA]">
              {active.lines.map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#16A34A] shrink-0" />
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
