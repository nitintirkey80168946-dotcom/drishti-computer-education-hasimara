import { NextRequest, NextResponse } from "next/server";
import { getAllDatabaseRecords } from "@/lib/store";
import {
  isGoogleSheetsConfigured,
  syncStudentToGoogleSheet,
} from "@/lib/google-sheets";

export async function GET() {
  const db = getAllDatabaseRecords();
  const sheetsStatus = isGoogleSheetsConfigured();

  return NextResponse.json({
    sheetsStatus,
    counts: {
      users: db.users.length,
      enrollments: db.enrollments.length,
      certificates: db.certificates.length,
      qaSubmissions: db.qaSubmissions.length,
      waitlist: db.waitlist.length,
    },
    users: db.users,
    enrollments: db.enrollments,
    certificates: db.certificates,
    qaSubmissions: db.qaSubmissions,
    waitlist: db.waitlist,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { action?: string };
    if (body.action === "test_sync") {
      const result = await syncStudentToGoogleSheet({
        timestamp: new Date().toISOString(),
        event: "SIGN_IN",
        userName: "Admin Test Ping",
        googleEmail: "admin-test@drishticomputereducation.com",
        courseTitle: "AI for Office Work",
        paymentStatus: "Connection Test",
        paymentRef: "https://rzp.io/rzp/is0HuZY",
      });
      return NextResponse.json({ result });
    }
    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Sync test failed" }, { status: 500 });
  }
}
