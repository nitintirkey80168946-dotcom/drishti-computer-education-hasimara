import { NextRequest, NextResponse } from "next/server";
import {
  getCurrentSession,
  getStudentStateCookie,
  SESSION_COOKIE_NAME,
  signSessionToken,
  STATE_COOKIE_NAME,
} from "@/lib/auth";
import {
  getCertificatesForUser,
  getCompletedChapters,
  getEnrollmentsForUser,
  upsertUser,
} from "@/lib/store";
import { syncStudentToGoogleSheet } from "@/lib/google-sheets";

function mergeUniqueEnrollments(
  a: ReturnType<typeof getEnrollmentsForUser>,
  b: ReturnType<typeof getEnrollmentsForUser>
) {
  const map = new Map<string, (typeof a)[number]>();
  for (const e of [...b, ...a]) {
    map.set(e.courseId, e);
  }
  return Array.from(map.values());
}

export async function GET() {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({
      user: null,
      enrollments: [],
      completedChapters: [],
      certificates: [],
    });
  }

  const cookieState = await getStudentStateCookie(session.email);
  const enrollments = mergeUniqueEnrollments(
    getEnrollmentsForUser(session.email),
    cookieState.enrollments
  );
  const completedChapters = Array.from(
    new Set([
      ...cookieState.completedChapters,
      ...getCompletedChapters(session.email, "ai-for-office-work"),
    ])
  );
  const dbCerts = getCertificatesForUser(session.email);
  const certificates = dbCerts.length > 0 ? dbCerts : cookieState.certificates;

  return NextResponse.json({
    user: {
      name: session.name,
      email: session.email,
      avatar: session.avatar,
    },
    enrollments,
    completedChapters,
    certificates,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      name?: string;
      email?: string;
      credential?: string;
      avatar?: string;
    };

    let finalName = (body.name || "").trim();
    let finalEmail = (body.email || "").trim().toLowerCase();
    let finalAvatar = body.avatar;

    // If Google Identity Services JWT credential is provided, verify via Google tokeninfo
    if (body.credential) {
      const verifyRes = await fetch(
        `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(body.credential)}`
      );
      if (!verifyRes.ok) {
        return NextResponse.json(
          { error: "Invalid Google ID token. Please try signing in again." },
          { status: 401 }
        );
      }
      const tokenData = (await verifyRes.json()) as {
        email?: string;
        name?: string;
        picture?: string;
        aud?: string;
      };
      const expectedAud = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
      if (expectedAud && tokenData.aud !== expectedAud) {
        return NextResponse.json(
          { error: "Google token audience mismatch." },
          { status: 401 }
        );
      }
      if (!tokenData.email) {
        return NextResponse.json(
          { error: "Google account email missing." },
          { status: 400 }
        );
      }
      finalEmail = tokenData.email.toLowerCase();
      finalName = finalName || tokenData.name || finalEmail.split("@")[0];
      finalAvatar = tokenData.picture || finalAvatar;
    }

    if (!finalName || finalName.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full User Name (at least 2 characters)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!finalEmail || !emailRegex.test(finalEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid Google Email address." },
        { status: 400 }
      );
    }

    const user = upsertUser({
      name: finalName,
      email: finalEmail,
      avatar: finalAvatar,
    });

    await syncStudentToGoogleSheet({
      timestamp: new Date().toISOString(),
      event: "SIGN_IN",
      userName: user.name,
      googleEmail: user.email,
      courseTitle: "AI for Office Work",
      paymentStatus: "Registered",
      paymentRef: body.credential ? "Google OAuth @me" : "Google @me Sign-In",
    });

    const token = signSessionToken({
      email: user.email,
      name: user.name,
      avatar: user.avatar,
    });

    const cookieState = await getStudentStateCookie(user.email);
    const enrollments = mergeUniqueEnrollments(
      getEnrollmentsForUser(user.email),
      cookieState.enrollments
    );
    const completedChapters = Array.from(
      new Set([
        ...cookieState.completedChapters,
        ...getCompletedChapters(user.email, "ai-for-office-work"),
      ])
    );
    const dbCerts = getCertificatesForUser(user.email);
    const certificates = dbCerts.length > 0 ? dbCerts : cookieState.certificates;

    const res = NextResponse.json({
      user: {
        name: user.name,
        email: user.email,
        avatar: user.avatar,
      },
      enrollments,
      completedChapters,
      certificates,
    });

    res.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
      secure: process.env.NODE_ENV === "production",
    });

    return res;
  } catch {
    return NextResponse.json(
      { error: "Failed to authenticate user." },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(SESSION_COOKIE_NAME);
  res.cookies.delete(STATE_COOKIE_NAME);
  return res;
}
