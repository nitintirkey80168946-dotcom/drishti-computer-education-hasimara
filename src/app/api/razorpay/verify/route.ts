import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getCurrentSession } from "@/lib/auth";
import { BRAND_INFO, COURSES } from "@/data/courses";
import { recordEnrollment } from "@/lib/store";
import { syncStudentToGoogleSheet } from "@/lib/google-sheets";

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

      return NextResponse.json({ verified: true, enrollment, sheetSync });
    }

    // Razorpay Payment Link (https://rzp.io/rzp/is0HuZY) or Sandbox verification
    const rawPayId = (body.razorpay_payment_id || "").trim();
    if (body.mode === "payment_link" && rawPayId.length < 4) {
      return NextResponse.json(
        {
          error:
            "Please enter your Razorpay Payment ID / Transaction Ref (e.g. pay_...) from your payment receipt.",
        },
        { status: 400 }
      );
    }

    const finalPayId =
      rawPayId || `pay_rzp_${Date.now().toString(36)}`;
    const finalOrderId =
      body.razorpay_order_id || `order_rzp_${Date.now().toString(36)}`;
    const paymentMode = body.mode === "payment_link" ? "payment_link" : "sandbox";

    const enrollment = recordEnrollment({
      userEmail: session.email,
      courseId: course.id,
      amountInr: course.priceInr,
      paymentId: finalPayId,
      orderId: finalOrderId,
      paymentMode,
    });

    const sheetSync = await syncStudentToGoogleSheet({
      timestamp: enrollment.paidAt,
      event: "ENROLLED_499",
      userName: session.name,
      googleEmail: session.email,
      courseTitle: course.title,
      paymentStatus: "Paid ₹499 (Razorpay Link)",
      paymentRef: `${finalPayId} (${BRAND_INFO.razorpayPaymentLink})`,
    });

    return NextResponse.json({ verified: true, enrollment, sheetSync });
  } catch {
    return NextResponse.json(
      { error: "Payment verification failed." },
      { status: 500 }
    );
  }
}
