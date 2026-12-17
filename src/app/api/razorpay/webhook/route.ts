import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { BRAND_INFO } from "@/data/courses";
import { recordEnrollment } from "@/lib/store";
import { syncStudentToGoogleSheet } from "@/lib/google-sheets";

/**
 * Razorpay Webhook endpoint for automatic unlock & Google Sheets logging
 * when payments arrive via https://rzp.io/rzp/is0HuZY
 */
export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature");
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;

    if (!webhookSecret || !signature) {
      return NextResponse.json(
        { error: "Webhook signature verification is not configured or missing." },
        { status: 401 }
      );
    }

    const expected = crypto
      .createHmac("sha256", webhookSecret)
      .update(rawBody)
      .digest("hex");
    const expectedBuf = Buffer.from(expected, "utf8");
    const signatureBuf = Buffer.from(signature, "utf8");
    if (
      expectedBuf.length !== signatureBuf.length ||
      !crypto.timingSafeEqual(expectedBuf, signatureBuf)
    ) {
      return NextResponse.json({ error: "Invalid webhook signature" }, { status: 401 });
    }

    const payload = JSON.parse(rawBody) as {
      event?: string;
      payload?: {
        payment?: {
          entity?: {
            id?: string;
            order_id?: string;
            email?: string;
            contact?: string;
            amount?: number;
            notes?: { name?: string; studentName?: string };
          };
        };
      };
    };

    const entity = payload.payload?.payment?.entity;
    const email = entity?.email?.trim().toLowerCase();
    const paymentId = entity?.id || `pay_wh_${Date.now().toString(36)}`;
    const orderId = entity?.order_id || `order_wh_${Date.now().toString(36)}`;

    if (
      (payload.event === "payment.captured" || payload.event === "payment_link.paid") &&
      email
    ) {
      const enrollment = recordEnrollment({
        userEmail: email,
        courseId: "ai-for-office-work",
        amountInr: entity?.amount ? Math.round(entity.amount / 100) : 499,
        paymentId,
        orderId,
        paymentMode: "payment_link",
      });

      await syncStudentToGoogleSheet({
        timestamp: enrollment.paidAt,
        event: "ENROLLED_499",
        userName: entity?.notes?.studentName || entity?.notes?.name || email.split("@")[0],
        googleEmail: email,
        courseTitle: "AI for Office Work",
        paymentStatus: "Paid ₹499 (Webhook)",
        paymentRef: `${paymentId} (${BRAND_INFO.razorpayPaymentLink})`,
        whatsappNo: entity?.contact || "",
      });

      return NextResponse.json({ ok: true, enrolled: email });
    }

    return NextResponse.json({ ok: true, ignored: payload.event || "unknown" });
  } catch {
    return NextResponse.json({ error: "Webhook processing error" }, { status: 500 });
  }
}
