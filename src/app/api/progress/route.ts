import { NextRequest, NextResponse } from "next/server";
import {
  getCurrentSession,
  getStudentStateCookie,
  signStudentStateToken,
  STATE_COOKIE_NAME,
  stateCookieOptions,
} from "@/lib/auth";
import { COURSES } from "@/data/courses";
import {
  isUserEnrolled,
  markAllChaptersCompleted,
  markChapterCompleted,
} from "@/lib/store";

export async function POST(req: NextRequest) {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: "Please sign in first." }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      courseId?: string;
      chapterId?: string;
      completeAll?: boolean;
    };

    const courseId = body.courseId || "ai-for-office-work";
    const course = COURSES.find((c) => c.id === courseId);
    if (!course) {
      return NextResponse.json({ error: "Course not found." }, { status: 404 });
    }

    const cookieState = await getStudentStateCookie(session.email);
    const enrolled =
      isUserEnrolled(session.email, course.id) ||
      cookieState.enrollments.some((e) => e.courseId === course.id);

    const buildProgressResponse = (completedChapters: string[]) => {
      const merged = Array.from(
        new Set([...cookieState.completedChapters, ...completedChapters])
      );
      const token = signStudentStateToken({
        email: session.email,
        enrollments: cookieState.enrollments,
        completedChapters: merged,
        certificates: cookieState.certificates,
      });
      const res = NextResponse.json({ completedChapters: merged });
      res.cookies.set(STATE_COOKIE_NAME, token, stateCookieOptions());
      return res;
    };

    if (body.completeAll) {
      if (!enrolled) {
        return NextResponse.json(
          { error: "Please unlock the course (₹499) before completing paid chapters." },
          { status: 403 }
        );
      }
      const completedChapters = markAllChaptersCompleted(
        session.email,
        course.id,
        course.chapters.map((ch) => ch.id)
      );
      return buildProgressResponse(completedChapters);
    }

    const chapter = course.chapters.find((c) => c.id === body.chapterId);
    if (!chapter) {
      return NextResponse.json({ error: "Chapter not found." }, { status: 404 });
    }

    if (!chapter.isFree && !enrolled) {
      return NextResponse.json(
        { error: "Unlock this chapter via Razorpay (₹499) first." },
        { status: 403 }
      );
    }

    const completedChapters = markChapterCompleted(
      session.email,
      course.id,
      chapter.id
    );
    return buildProgressResponse(completedChapters);
  } catch {
    return NextResponse.json(
      { error: "Failed to update progress." },
      { status: 500 }
    );
  }
}
