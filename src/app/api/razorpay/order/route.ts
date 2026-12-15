import { NextRequest, NextResponse } from "next/server";
import { getCurrentSession } from "@/lib/auth";
import { BRAND_INFO, COURSES } from "@/data/courses";
import { isUserEnrolled } from "@/lib/store";

export async function POST(req: NextRequest) {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json(
      { error: "Please sign in with your Google Account & Name first." },
      { status: 401 }
    );
  }

  try {
    const body = (await req.json()) as { courseId?: string };
    const courseId = body.courseId || "ai-for-office-work";
    const course = COURSES.find((c) => c.id === courseId);

    if (!course || course.status !== "active") {
      return NextResponse.json(
        { error: "Selected course is not available for enrollment yet." },
        { status: 400 }
      );
    }

    if (isUserEnrolled(session.email, course.id)) {
      return NextResponse.json({ alreadyEnrolled: true });
    }

    const amountPaise = course.priceInr * 100;
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (keyId && keySecret) {
      const authHeader = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
      const rzpRes = await fetch("https://api.razorpay.com/v1/orders", {
        method: "POST",
        headers: {
          Authorization: `Basic ${authHeader}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: amountPaise,
          currency: "INR",
          receipt: `drishti_${course.id}_${Date.now()}`,
          notes: {
            courseId: course.id,
            courseTitle: course.title,
            studentEmail: session.email,
            studentName: session.name,
            institute: "Drishti Computer Education Hasimara",
          },
        }),
      });

      if (!rzpRes.ok) {
        const errText = await rzpRes.text();
        return NextResponse.json(
          { error: `Razorpay order creation failed: ${errText}` },
          { status: 502 }
        );
      }

      const order = (await rzpRes.json()) as {
        id: string;
        amount: number;
        currency: string;
      };

      return NextResponse.json({
        mode: "live",
        keyId,
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
        courseTitle: course.title,
        studentName: session.name,
        studentEmail: session.email,
        paymentLink: BRAND_INFO.razorpayPaymentLink,
      });
    }

    // Use the institute's official Razorpay Payment Link: https://rzp.io/rzp/is0HuZY
    return NextResponse.json({
      mode: "payment_link",
      keyId: "rzp_link_is0HuZY",
      orderId: `order_link_${Date.now().toString(36)}`,
      amount: amountPaise,
      currency: "INR",
      courseTitle: course.title,
      studentName: session.name,
      studentEmail: session.email,
      paymentLink: process.env.NEXT_PUBLIC_RAZORPAY_PAYMENT_LINK || BRAND_INFO.razorpayPaymentLink,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to initiate Razorpay checkout." },
      { status: 500 }
    );
  }
}
