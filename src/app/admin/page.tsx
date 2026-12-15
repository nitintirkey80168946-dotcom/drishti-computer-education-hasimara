"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  CheckCircle2,
  ClipboardCopy,
  Download,
  FileSpreadsheet,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Users,
} from "lucide-react";
import type {
  CertificateRecord,
  EnrollmentRecord,
  QaSubmissionEntry,
  UserRecord,
} from "@/lib/store";

interface AdminData {
  sheetsStatus: {
    configured: boolean;
    method: "apps_script" | "service_account" | "none";
  };
  counts: {
    users: number;
    enrollments: number;
    certificates: number;
    qaSubmissions: number;
    waitlist: number;
  };
  users: UserRecord[];
  enrollments: EnrollmentRecord[];
  certificates: CertificateRecord[];
  qaSubmissions: QaSubmissionEntry[];
}

const APPS_SCRIPT_SNIPPET = `function doPost(e) {
  var payload = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = payload.sheet || "Students";
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
    if (sheetName === "Students") {
      sheet.appendRow(["Timestamp","Event","User Name","Google Email","Course","Payment Status","Payment Ref","Full Name","Father's Name","Aadhar No","WhatsApp No","Cert Email","Certificate ID","MCQ Score","Passed"]);
    } else {
      sheet.appendRow(["Timestamp","Student Name","Google Email","Course","Certificate ID","Question #","Module","Question Text","Student Answer","Correct Answer","Result","Total Score"]);
    }
  }
  var rows = payload.rows || [];
  for (var i = 0; i < rows.length; i++) sheet.appendRow(rows[i]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}`;

function downloadCsv(filename: string, rows: (string | number)[][]) {
  const csv = rows
    .map((r) =>
      r.map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(",")
    )
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function AdminSheetsPage() {
  const [data, setData] = useState<AdminData | null>(null);
  const [loading, setLoading] = useState(true);
  const [testMsg, setTestMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const loadRecords = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/records", { cache: "no-store" });
      if (res.ok) {
        setData((await res.json()) as AdminData);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/records", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((json: AdminData | null) => {
        if (active && json) setData(json);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleTestSync = async () => {
    setTestMsg("Testing Google Sheets sync...");
    const res = await fetch("/api/admin/records", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "test_sync" }),
    });
    const json = (await res.json()) as {
      result?: { synced: boolean; detail: string };
    };
    setTestMsg(json.result?.detail || "Test finished.");
  };

  const handleExportStudents = () => {
    if (!data) return;
    const header = [
      "User Name",
      "Google Email",
      "Course",
      "Payment ID",
      "Amount INR",
      "Certificate ID",
      "Full Name",
      "Father's Name",
      "WhatsApp",
      "Score",
    ];
    const rows = data.users.map((u) => {
      const enr = data.enrollments.find((e) => e.userEmail === u.email);
      const cert = data.certificates.find((c) => c.userEmail === u.email);
      return [
        u.name,
        u.email,
        enr?.courseId || "Not Enrolled",
        enr?.paymentId || "",
        enr?.amountInr || 0,
        cert?.certificateId || "",
        cert?.fullName || "",
        cert?.fatherName || "",
        cert?.whatsappNo || "",
        cert ? `${cert.score}/${cert.totalQuestions}` : "",
      ];
    });
    downloadCsv("drishti-students.csv", [header, ...rows]);
  };

  const handleExportQa = () => {
    if (!data) return;
    const header = [
      "Timestamp",
      "Student Name",
      "Google Email",
      "Certificate ID",
      "Question #",
      "Module",
      "Question Text",
      "Student Answer",
      "Correct Answer",
      "Result",
      "Score",
    ];
    const rows: (string | number)[][] = [];
    for (const sub of data.qaSubmissions) {
      for (const item of sub.items) {
        rows.push([
          sub.submittedAt,
          sub.studentName,
          sub.googleEmail,
          sub.certificateId,
          item.questionNumber,
          item.module,
          item.questionText,
          item.studentAnswer,
          item.correctAnswer,
          item.isCorrect ? "Correct" : "Wrong",
          `${sub.score}/${sub.totalQuestions}`,
        ]);
      }
    }
    downloadCsv("drishti-student-qa.csv", [header, ...rows]);
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] py-12 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#0071E3] border border-black/[0.06]">
              <FileSpreadsheet className="h-3.5 w-3.5" />
              Google Sheets &amp; Vercel Admin
            </span>
            <h1 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#1D1D1F]">
              Students &amp; 15-MCQ Records
            </h1>
            <p className="text-sm text-[#6E6E73]">
              Every Google Sign-In, Razorpay payment (https://rzp.io/rzp/is0HuZY), and
              15-MCQ Q&amp;A attempt syncs here and to your Google Sheet.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void loadRecords()}
            className="inline-flex items-center gap-2 rounded-full bg-white border border-black/[0.08] px-4 py-2 text-xs font-medium text-[#1D1D1F] hover:bg-[#E8E8ED] self-start cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Students Signed In", value: data?.counts.users ?? 0 },
            { label: "₹499 Enrollments", value: data?.counts.enrollments ?? 0 },
            { label: "Certificates Issued", value: data?.counts.certificates ?? 0 },
            { label: "15-MCQ Q&A Attempts", value: data?.counts.qaSubmissions ?? 0 },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-[24px] bg-white border border-black/[0.06] p-5"
            >
              <span className="text-xs text-[#6E6E73]">{stat.label}</span>
              <p className="mt-1 text-3xl font-semibold tracking-tight text-[#1D1D1F]">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Google Sheets Connection & Vercel Setup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-[28px] bg-white border border-black/[0.06] p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck
                  className={`h-5 w-5 ${
                    data?.sheetsStatus.configured ? "text-[#16A34A]" : "text-[#EAB308]"
                  }`}
                />
                <h2 className="text-lg font-semibold text-[#1D1D1F]">
                  Google Sheets Auto-Sync Setup
                </h2>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  data?.sheetsStatus.configured
                    ? "bg-[#16A34A]/15 text-[#16A34A]"
                    : "bg-[#FACC15]/40 text-[#1D1D1F]"
                }`}
              >
                {data?.sheetsStatus.configured
                  ? `Connected (${data.sheetsStatus.method})`
                  : "Needs GOOGLE_SHEETS_WEBHOOK_URL"}
              </span>
            </div>

            <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-[#424245]">
              <li>
                Create a Google Sheet and open <strong>Extensions → Apps Script</strong>.
              </li>
              <li>
                Paste the script below, click <strong>Deploy → New deployment → Web app</strong>{" "}
                (Execute as: <em>Me</em>, Who has access: <em>Anyone</em>).
              </li>
              <li>
                Copy the Web App URL into Vercel Environment Variables as{" "}
                <code className="rounded bg-[#F5F5F7] px-1.5 py-0.5 font-mono text-xs">
                  GOOGLE_SHEETS_WEBHOOK_URL
                </code>
                .
              </li>
            </ol>

            <div className="relative rounded-2xl bg-[#1D1D1F] p-4 text-xs text-[#E5E5EA]">
              <button
                type="button"
                onClick={() => {
                  void navigator.clipboard.writeText(APPS_SCRIPT_SNIPPET);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2500);
                }}
                className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/20 px-3 py-1 text-[11px] text-white cursor-pointer"
              >
                <ClipboardCopy className="h-3 w-3" />
                {copied ? "Copied!" : "Copy Script"}
              </button>
              <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed pr-24">
                {APPS_SCRIPT_SNIPPET}
              </pre>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => void handleTestSync()}
                className="rounded-full bg-[#0071E3] hover:bg-[#0077ED] px-5 py-2 text-xs font-medium text-white cursor-pointer"
              >
                Test Google Sheet Sync
              </button>
              {testMsg && <span className="text-xs text-[#424245]">{testMsg}</span>}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-[28px] bg-[#1D1D1F] text-white p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 text-[#FACC15]">
              <Rocket className="h-5 w-5" />
              <h2 className="text-lg font-semibold">Vercel Deployment Ready</h2>
            </div>
            <p className="text-xs sm:text-sm text-[#A1A1A6] leading-relaxed">
              This project is configured for Vercel Serverless (`/tmp` persistence +
              stateless HMAC cookies + Google Sheets live sync).
            </p>
            <div className="space-y-2 rounded-2xl bg-black/50 p-4 font-mono text-[11px] text-[#E5E5EA]">
              <p className="text-[#86868B]"># Required Vercel Env Vars</p>
              <p>AUTH_SECRET=your-random-secret</p>
              <p>GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/...</p>
              <p>NEXT_PUBLIC_RAZORPAY_PAYMENT_LINK=https://rzp.io/rzp/is0HuZY</p>
              <p className="text-[#86868B] pt-1"># Optional Live Keys</p>
              <p>NEXT_PUBLIC_GOOGLE_CLIENT_ID=...</p>
              <p>RAZORPAY_WEBHOOK_SECRET=...</p>
              <p>RESEND_API_KEY=...</p>
            </div>
            <p className="text-xs text-[#A1A1A6]">
              Deploy by pushing to GitHub &amp; importing into{" "}
              <strong className="text-white">vercel.com/new</strong>, or run{" "}
              <code className="text-[#FACC15]">npx vercel --prod</code>.
            </p>
          </div>
        </div>

        {/* Students Table */}
        <div className="rounded-[28px] bg-white border border-black/[0.06] p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-[#0071E3]" />
              <h2 className="text-lg font-semibold text-[#1D1D1F]">
                Students &amp; Enrollments (`Students` Tab)
              </h2>
            </div>
            <button
              type="button"
              onClick={handleExportStudents}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] px-4 py-2 text-xs font-medium text-[#1D1D1F] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Export Students CSV
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-black/[0.08] text-[#6E6E73]">
                  <th className="py-3 pr-4 font-semibold">Name</th>
                  <th className="py-3 pr-4 font-semibold">Google Email</th>
                  <th className="py-3 pr-4 font-semibold">Payment</th>
                  <th className="py-3 pr-4 font-semibold">Certificate ID</th>
                  <th className="py-3 font-semibold">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.05]">
                {!data || data.users.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-[#86868B]">
                      No students recorded yet. Sign in or complete an enrollment to see
                      live records.
                    </td>
                  </tr>
                ) : (
                  data.users.map((u) => {
                    const enr = data.enrollments.find((e) => e.userEmail === u.email);
                    const cert = data.certificates.find((c) => c.userEmail === u.email);
                    return (
                      <tr key={u.id}>
                        <td className="py-3 pr-4 font-medium text-[#1D1D1F]">{u.name}</td>
                        <td className="py-3 pr-4 text-[#424245]">{u.email}</td>
                        <td className="py-3 pr-4">
                          {enr ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#16A34A]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#16A34A]">
                              <CheckCircle2 className="h-3 w-3" /> ₹{enr.amountInr} ({enr.paymentId})
                            </span>
                          ) : (
                            <span className="text-[#86868B]">Free Preview</span>
                          )}
                        </td>
                        <td className="py-3 pr-4 font-mono text-[#0071E3]">
                          {cert?.certificateId || "—"}
                        </td>
                        <td className="py-3 font-semibold text-[#1D1D1F]">
                          {cert ? `${cert.score}/${cert.totalQuestions}` : "—"}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Student Q&A Table */}
        <div className="rounded-[28px] bg-white border border-black/[0.06] p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <FileSpreadsheet className="h-5 w-5 text-[#16A34A]" />
              <h2 className="text-lg font-semibold text-[#1D1D1F]">
                Student 15-MCQ Questions &amp; Answers (`Student_QA` Tab)
              </h2>
            </div>
            <button
              type="button"
              onClick={handleExportQa}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] px-4 py-2 text-xs font-medium text-[#1D1D1F] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Export Q&amp;A CSV
            </button>
          </div>

          {!data || data.qaSubmissions.length === 0 ? (
            <p className="py-6 text-center text-xs text-[#86868B]">
              No MCQ submissions recorded yet.
            </p>
          ) : (
            <div className="space-y-4">
              {data.qaSubmissions.map((sub) => (
                <div
                  key={sub.id}
                  className="rounded-2xl border border-black/[0.06] bg-[#F5F5F7] p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div>
                      <strong className="text-[#1D1D1F]">{sub.studentName}</strong> (
                      {sub.googleEmail})
                    </div>
                    <span className="rounded-full bg-white px-3 py-1 font-semibold text-[#1D1D1F]">
                      Score: {sub.score}/{sub.totalQuestions} •{" "}
                      {sub.passed ? "PASSED" : "RETRY"}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-[11px]">
                    {sub.items.map((it) => (
                      <div
                        key={it.questionNumber}
                        className="rounded-xl bg-white p-2.5 border border-black/[0.04]"
                      >
                        <div className="flex items-center justify-between font-semibold">
                          <span>
                            Q{it.questionNumber} ({it.module})
                          </span>
                          <span
                            className={
                              it.isCorrect ? "text-[#16A34A]" : "text-red-600"
                            }
                          >
                            {it.isCorrect ? "✓ Correct" : "✗ Wrong"}
                          </span>
                        </div>
                        <p className="text-[#6E6E73] mt-1 line-clamp-2">
                          Ans: {it.studentAnswer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
