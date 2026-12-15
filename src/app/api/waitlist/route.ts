import { NextRequest, NextResponse } from "next/server";
import { addWaitlistEntry } from "@/lib/store";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      email?: string;
      whatsappNo?: string;
      courseId?: string;
    };

    const email = (body.email || "").trim().toLowerCase();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const entry = addWaitlistEntry({
      email,
      whatsappNo: body.whatsappNo,
      courseId: body.courseId || "ai-for-business",
    });

    return NextResponse.json({
      ok: true,
      entry,
      message: "You are on the priority waitlist for AI for Business!",
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to join waitlist." },
      { status: 500 }
    );
  }
}
