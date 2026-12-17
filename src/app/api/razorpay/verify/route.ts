import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  getCurrentSession,
  getStudentStateCookie,
  signStudentStateToken,
  STATE_COOKIE_NAME,
  stateCookieOptions,
} from "@/lib/auth";
import { BRAND_INFO, COURSES } from "@/data/courses";
import { EnrollmentRecord, recordEnrollment } from "@/lib/store";
import { syncStudentToGoogleSheet } from "@/lib/google-sheets";

const PAYMENT_REF_REGEX = /^(pay_[A-Za-z0-9]{10,24}|\d{12,22})$/;

async function buildVerifiedResponse(
  email: string,
  enrollment: EnrollmentRecord,
  sheetSync: Awaited<ReturnType<typeof syncStudentToGoogleSheet>>
) {
  const cookieState = await getStudentStateCookie(email);
  const existing = cookieState.enrollments.filter(
    (item) => item.courseId !== enrollment.courseId
  );
  const stateToken = signStudentStateToken({
    email,
    enrollments: [...existing, enrollment],
    completedChapters: cookieState.completedChapters,
    certificates: cookieState.certificates,
  });

  const res = NextResponse.json({ verified: true, enrollment, sheetSync });
  res.cookies.set(STATE_COOKIE_NAME, stateToken, stateCookieOptions());
  return res;
}

export async function POST(req: NextRequest) {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      courseId?: string;
      mode?: "live" | "payment_link" | "sandbox";
      razorpay_order_id?: string;
      razorpay_payment_id?: string;
      razorpay_signature?: string;
    };

    const courseId = body.courseId || "ai-for-office-work";
    const course = COURSES.find((c) => c.id === courseId);
    if (!course) {
      return NextResponse.json({ error: "Course not found." }, { status: 404 });
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (body.mode === "live" && keySecret) {
      if (!body.razorpay_order_id || !body.razorpay_payment_id || !body.razorpay_signature) {
        return NextResponse.json(
          { error: "Missing Razorpay payment signature fields." },
          { status: 400 }
        );
      }
      const expected = crypto
        .createHmac("sha256", keySecret)
        .update(`${body.razorpay_order_id}|${body.razorpay_payment_id}`)
        .digest("hex");

      if (expected !== body.razorpay_signature) {
        return NextResponse.json(
          { error: "Invalid Razorpay payment signature." },
          { status: 400 }
        );
      }

      const enrollment = recordEnrollment({
        userEmail: session.email,
        courseId: course.id,
        amountInr: course.priceInr,
        paymentId: body.razorpay_payment_id,
        orderId: body.razorpay_order_id,
        paymentMode: "razorpay",
      });

      const sheetSync = await syncStudentToGoogleSheet({
        timestamp: enrollment.paidAt,
        event: "ENROLLED_499",
        userName: session.name,
        googleEmail: session.email,
        courseTitle: course.title,
        paymentStatus: "Paid ₹499 (Razorpay)",
        paymentRef: enrollment.paymentId,
      });

      return buildVerifiedResponse(session.email, enrollment, sheetSync);
    }

    // Razorpay Payment Link (https://rzp.io/rzp/is0HuZY) verification
    const rawPayId = (body.razorpay_payment_id || "").trim();
    if (!PAYMENT_REF_REGEX.test(rawPayId)) {
      return NextResponse.json(
        {
          error:
            "Please enter a valid Razorpay Payment ID (e.g. pay_Q2x8AbCdEf1234) or 12-22 digit UPI/UTR reference from your receipt.",
        },
        { status: 400 }
      );
    }

    const keyId = process.env.RAZORPAY_KEY_ID;
    if (keyId && keySecret && rawPayId.startsWith("pay_")) {
      const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
      const rzpRes = await fetch(
        `https://api.razorpay.com/v1/payments/${encodeURIComponent(rawPayId)}`,
        {
          headers: { Authorization: `Basic ${auth}` },
          cache: "no-store",
        }
      );

      if (!rzpRes.ok) {
        return NextResponse.json(
          { error: "Razorpay could not find this Payment ID. Please check your receipt." },
          { status: 400 }
        );
      }

      const paymentData = (await rzpRes.json()) as {
        status?: string;
        amount?: number;
      };
      if (
        (paymentData.status !== "captured" && paymentData.status !== "authorized") ||
        Number(paymentData.amount || 0) < course.priceInr * 100
      ) {
        return NextResponse.json(
          {
            error: `Payment ${rawPayId} is not captured for ₹${course.priceInr}. Current status: ${paymentData.status || "unknown"}.`,
          },
          { status: 400 }
        );
      }
    }

    const finalOrderId =
      body.razorpay_order_id || `order_rzp_${Date.now().toString(36)}`;

    const enrollment = recordEnrollment({
      userEmail: session.email,
      courseId: course.id,
      amountInr: course.priceInr,
      paymentId: rawPayId,
      orderId: finalOrderId,
      paymentMode: "payment_link",
    });

    const sheetSync = await syncStudentToGoogleSheet({
      timestamp: enrollment.paidAt,
      event: "ENROLLED_499",
      userName: session.name,
      googleEmail: session.email,
      courseTitle: course.title,
      paymentStatus: "Paid ₹499 (Razorpay Link)",
      paymentRef: `${rawPayId} (${BRAND_INFO.razorpayPaymentLink})`,
    });

    return buildVerifiedResponse(session.email, enrollment, sheetSync);
  } catch {
    return NextResponse.json(
      { error: "Payment verification failed." },
      { status: 500 }
    );
  }
}
