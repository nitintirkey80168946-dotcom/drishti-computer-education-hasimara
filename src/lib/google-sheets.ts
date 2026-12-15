import crypto from "node:crypto";

export interface StudentSheetRow {
  timestamp: string;
  event: "SIGN_IN" | "ENROLLED_499" | "CERT_PASSED" | "CERT_ATTEMPT";
  userName: string;
  googleEmail: string;
  courseTitle: string;
  paymentStatus: string;
  paymentRef: string;
  fullName?: string;
  fatherName?: string;
  aadharNo?: string;
  whatsappNo?: string;
  certEmail?: string;
  certificateId?: string;
  score?: string;
  passed?: string;
}

export interface StudentQaSheetRow {
  timestamp: string;
  studentName: string;
  googleEmail: string;
  courseTitle: string;
  certificateId: string;
  questionNumber: number;
  module: string;
  questionText: string;
  studentAnswer: string;
  correctAnswer: string;
  result: "Correct" | "Wrong";
  totalScore: string;
}

export interface SheetSyncResult {
  synced: boolean;
  provider: "apps_script" | "service_account" | "local_only";
  detail: string;
}

async function getGoogleAccessToken(
  clientEmail: string,
  privateKeyPem: string
): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const header = Buffer.from(
    JSON.stringify({ alg: "RS256", typ: "JWT" })
  ).toString("base64url");
  const claim = Buffer.from(
    JSON.stringify({
      iss: clientEmail,
      scope: "https://www.googleapis.com/auth/spreadsheets",
      aud: "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now,
    })
  ).toString("base64url");

  const signingInput = `${header}.${claim}`;
  const normalizedKey = privateKeyPem.replace(/\\n/g, "\n");
  const signature = crypto
    .createSign("RSA-SHA256")
    .update(signingInput)
    .sign(normalizedKey, "base64url");

  const assertion = `${signingInput}.${signature}`;

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });

  if (!tokenRes.ok) {
    throw new Error(`Google OAuth token error: ${await tokenRes.text()}`);
  }

  const json = (await tokenRes.json()) as { access_token: string };
  return json.access_token;
}

async function appendRowsToGoogleSheet(
  sheetName: "Students" | "Student_QA",
  rows: (string | number)[][]
): Promise<SheetSyncResult> {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  const sheetId = process.env.GOOGLE_SHEET_ID?.trim();
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim();
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.trim();

  // Method 1: Google Apps Script Web App Webhook (easiest for Vercel)
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          secret: process.env.GOOGLE_SHEETS_WEBHOOK_SECRET || "",
          sheet: sheetName,
          rows,
        }),
      });
      if (res.ok) {
        return {
          synced: true,
          provider: "apps_script",
          detail: `Synced ${rows.length} row(s) to Google Sheet tab "${sheetName}".`,
        };
      }
      return {
        synced: false,
        provider: "apps_script",
        detail: `Webhook HTTP ${res.status}`,
      };
    } catch (err) {
      return {
        synced: false,
        provider: "apps_script",
        detail: err instanceof Error ? err.message : "Webhook sync failed",
      };
    }
  }

  // Method 2: Google Sheets API v4 via Service Account
  if (sheetId && clientEmail && privateKey) {
    try {
      const token = await getGoogleAccessToken(clientEmail, privateKey);
      const range = encodeURIComponent(`${sheetName}!A1`);
      const apiRes = await fetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${range}:append?valueInputOption=USER_ENTERED`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ values: rows }),
        }
      );
      if (apiRes.ok) {
        return {
          synced: true,
          provider: "service_account",
          detail: `Appended ${rows.length} row(s) to "${sheetName}" via Sheets API v4.`,
        };
      }
      return {
        synced: false,
        provider: "service_account",
        detail: `Sheets API HTTP ${apiRes.status}: ${await apiRes.text()}`,
      };
    } catch (err) {
      return {
        synced: false,
        provider: "service_account",
        detail: err instanceof Error ? err.message : "Sheets API error",
      };
    }
  }

  return {
    synced: false,
    provider: "local_only",
    detail:
      "Saved locally & in Admin Dashboard. Add GOOGLE_SHEETS_WEBHOOK_URL in Vercel Env Vars to stream live to Google Sheets.",
  };
}

export async function syncStudentToGoogleSheet(
  entry: StudentSheetRow
): Promise<SheetSyncResult> {
  const row = [
    entry.timestamp,
    entry.event,
    entry.userName,
    entry.googleEmail,
    entry.courseTitle,
    entry.paymentStatus,
    entry.paymentRef,
    entry.fullName || "",
    entry.fatherName || "",
    entry.aadharNo || "",
    entry.whatsappNo || "",
    entry.certEmail || "",
    entry.certificateId || "",
    entry.score || "",
    entry.passed || "",
  ];
  return appendRowsToGoogleSheet("Students", [row]);
}

export async function syncStudentQaToGoogleSheet(
  entries: StudentQaSheetRow[]
): Promise<SheetSyncResult> {
  if (entries.length === 0) {
    return { synced: true, provider: "local_only", detail: "No QA rows" };
  }
  const rows = entries.map((q) => [
    q.timestamp,
    q.studentName,
    q.googleEmail,
    q.courseTitle,
    q.certificateId,
    q.questionNumber,
    q.module,
    q.questionText,
    q.studentAnswer,
    q.correctAnswer,
    q.result,
    q.totalScore,
  ]);
  return appendRowsToGoogleSheet("Student_QA", rows);
}

export function isGoogleSheetsConfigured(): {
  configured: boolean;
  method: "apps_script" | "service_account" | "none";
} {
  if (process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim()) {
    return { configured: true, method: "apps_script" };
  }
  if (
    process.env.GOOGLE_SHEET_ID?.trim() &&
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim() &&
    process.env.GOOGLE_PRIVATE_KEY?.trim()
  ) {
    return { configured: true, method: "service_account" };
  }
  return { configured: false, method: "none" };
}
