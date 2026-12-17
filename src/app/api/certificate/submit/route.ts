import { NextRequest, NextResponse } from "next/server";
import {
  getCurrentSession,
  getStudentStateCookie,
  signStudentStateToken,
  STATE_COOKIE_NAME,
  stateCookieOptions,
} from "@/lib/auth";
import { BRAND_INFO, COURSES } from "@/data/courses";
import { COURSE_MCQ_QUESTIONS, PASSING_SCORE } from "@/data/quiz";
import {
  CertificateRecord,
  getCompletedChapters,
  isUserEnrolled,
  saveCertificate,
  saveQaSubmission,
} from "@/lib/store";
import {
  syncStudentQaToGoogleSheet,
  syncStudentToGoogleSheet,
} from "@/lib/google-sheets";

export async function POST(req: NextRequest) {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json(
      { error: "Please sign in with your Google Account first." },
      { status: 401 }
    );
  }

  try {
    const body = (await req.json()) as {
      courseId?: string;
      fullName?: string;
      fatherName?: string;
      aadharNo?: string;
      whatsappNo?: string;
      email?: string;
      answers?: Record<number, number>;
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

    if (!enrolled) {
      return NextResponse.json(
        { error: "Please unlock the course (₹499) before applying for certification." },
        { status: 403 }
      );
    }

    const courseChapterIds = new Set(course.chapters.map((c) => c.id));
    const completed = Array.from(
      new Set([
        ...getCompletedChapters(session.email, course.id),
        ...cookieState.completedChapters.filter((id) => courseChapterIds.has(id)),
      ])
    );
    if (completed.length < course.chapters.length) {
      return NextResponse.json(
        {
          error: `Please complete all ${course.chapters.length} chapters first (${completed.length}/${course.chapters.length} completed).`,
        },
        { status: 400 }
      );
    }

    const fullName = (body.fullName || "").trim();
    const fatherName = (body.fatherName || "").trim();
    const aadharDigits = (body.aadharNo || "").replace(/\D/g, "");
    const whatsappDigits = (body.whatsappNo || "").replace(/\D/g, "");
    const email = (body.email || "").trim().toLowerCase();

    if (fullName.length < 2) {
      return NextResponse.json({ error: "Please enter your Full Name." }, { status: 400 });
    }
    if (fatherName.length < 2) {
      return NextResponse.json({ error: "Please enter your Father's Name." }, { status: 400 });
    }
    if (aadharDigits.length !== 12) {
      return NextResponse.json(
        { error: "Aadhar No must be a valid 12-digit number." },
        { status: 400 }
      );
    }
    if (whatsappDigits.length < 10 || whatsappDigits.length > 12) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit WhatsApp number." },
        { status: 400 }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid Email address." }, { status: 400 });
    }

    const answers = body.answers || {};
    let score = 0;
    const qaItems = COURSE_MCQ_QUESTIONS.map((q, idx) => {
      const selected = answers[q.id];
      const isCorrect = selected === q.correctIndex;
      if (isCorrect) score += 1;
      return {
        questionNumber: idx + 1,
        module: q.module,
        questionText: q.question,
        studentAnswer:
          selected !== undefined && q.options[selected]
            ? q.options[selected]
            : "Not Answered",
        correctAnswer: q.options[q.correctIndex],
        isCorrect,
        id: q.id,
        selected,
        correctIndex: q.correctIndex,
      };
    });

    const totalQuestions = COURSE_MCQ_QUESTIONS.length;
    const passed = score >= PASSING_SCORE;
    const nowIso = new Date().toISOString();
    const maskedAadhar = `XXXX-XXXX-${aadharDigits.slice(-4)}`;
    const normalizedWa = whatsappDigits.length === 10 ? `91${whatsappDigits}` : whatsappDigits;

    const certNumber = passed
      ? `DCEH-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 899999)}`
      : "ATTEMPT-NOT-PASSED";

    // Always save student's 15 Questions & Answers locally + to Google Sheets ("Student_QA" tab)
    saveQaSubmission({
      id: `qa_${Date.now().toString(36)}`,
      submittedAt: nowIso,
      studentName: fullName,
      googleEmail: session.email,
      courseTitle: course.title,
      certificateId: certNumber,
      score,
      totalQuestions,
      passed,
      items: qaItems.map((it) => ({
        questionNumber: it.questionNumber,
        module: it.module,
        questionText: it.questionText,
        studentAnswer: it.studentAnswer,
        correctAnswer: it.correctAnswer,
        isCorrect: it.isCorrect,
      })),
    });

    const [studentSheetSync, qaSheetSync] = await Promise.all([
      syncStudentToGoogleSheet({
        timestamp: nowIso,
        event: passed ? "CERT_PASSED" : "CERT_ATTEMPT",
        userName: session.name,
        googleEmail: session.email,
        courseTitle: course.title,
        paymentStatus: "Paid ₹499",
        paymentRef: BRAND_INFO.razorpayPaymentLink,
        fullName,
        fatherName,
        aadharNo: maskedAadhar,
        whatsappNo: `+${normalizedWa}`,
        certEmail: email,
        certificateId: certNumber,
        score: `${score}/${totalQuestions}`,
        passed: passed ? "YES" : "NO",
      }),
      syncStudentQaToGoogleSheet(
        qaItems.map((it) => ({
          timestamp: nowIso,
          studentName: fullName,
          googleEmail: session.email,
          courseTitle: course.title,
          certificateId: certNumber,
          questionNumber: it.questionNumber,
          module: it.module,
          questionText: it.questionText,
          studentAnswer: it.studentAnswer,
          correctAnswer: it.correctAnswer,
          result: it.isCorrect ? "Correct" : "Wrong",
          totalScore: `${score}/${totalQuestions}`,
        }))
      ),
    ]);

    if (!passed) {
      return NextResponse.json({
        passed: false,
        score,
        totalQuestions,
        passingScore: PASSING_SCORE,
        review: qaItems,
        sheetSync: { studentSheetSync, qaSheetSync },
        message: `You scored ${score}/${totalQuestions}. Minimum ${PASSING_SCORE}/${totalQuestions} is required to earn your certificate. Review and try again!`,
      });
    }

    const waMessage = encodeURIComponent(
      `🎓 *Certificate Issued - Drishti Computer Education Hasimara*\n\n` +
        `Congratulations *${fullName}* (S/O, D/O ${fatherName})!\n` +
        `Course: *${course.title}*\n` +
        `Certificate ID: *${certNumber}*\n` +
        `MCQ Score: *${score}/${totalQuestions}*\n` +
        `Verified via: ${BRAND_INFO.officialDomain}\n` +
        `Instructor: ${BRAND_INFO.instructor.name} (${BRAND_INFO.instructor.popularName})\n` +
        `Center: ${BRAND_INFO.address}`
    );
    const waLink = `https://wa.me/${normalizedWa}?text=${waMessage}`;

    let emailDispatch: CertificateRecord["emailDispatch"] = {
      status: "queued_local_receipt",
      detail: `Certificate PDF & verification link prepared for ${email} (configure RESEND_API_KEY in Vercel for live auto-email).`,
    };

    if (process.env.RESEND_API_KEY) {
      try {
        const resendRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from:
              process.env.EMAIL_FROM ||
              "Drishti Computer Education <certificates@drishticomputereducation.com>",
            to: [email],
            subject: `Your Verified Certificate (${certNumber}) — ${course.title}`,
            html: `
              <h2>Congratulations ${fullName}!</h2>
              <p>You have successfully completed <strong>${course.title}</strong> at <strong>${BRAND_INFO.name}</strong>.</p>
              <ul>
                <li><strong>Certificate ID:</strong> ${certNumber}</li>
                <li><strong>Father's Name:</strong> ${fatherName}</li>
                <li><strong>Aadhar Ref:</strong> ${maskedAadhar}</li>
                <li><strong>15-MCQ Score:</strong> ${score}/${totalQuestions}</li>
                <li><strong>Instructor:</strong> ${BRAND_INFO.instructor.name} (${BRAND_INFO.instructor.popularName})</li>
              </ul>
              <p>Verified under ${BRAND_INFO.officialSite} • ${BRAND_INFO.address}</p>
            `,
          }),
        });
        if (resendRes.ok) {
          emailDispatch = {
            status: "sent_via_api",
            detail: `Certificate email dispatched to ${email}.`,
          };
        }
      } catch {
        // Keep queued receipt fallback
      }
    }

    let whatsappDispatch: CertificateRecord["whatsappDispatch"] = {
      status: "ready_for_whatsapp",
      detail: `Certificate dispatch queued for +${normalizedWa}. Click "Send on WhatsApp" for instant copy.`,
      waLink,
    };

    if (process.env.WHATSAPP_API_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID) {
      try {
        const waRes = await fetch(
          `https://graph.facebook.com/v20.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`,
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${process.env.WHATSAPP_API_TOKEN}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              messaging_product: "whatsapp",
              to: normalizedWa,
              type: "text",
              text: {
                body: `Congratulations ${fullName}! Your Drishti Computer Education Hasimara certificate (${certNumber}) for ${course.title} has been issued with score ${score}/${totalQuestions}. Verified via ${BRAND_INFO.officialDomain}.`,
              },
            }),
          }
        );
        if (waRes.ok) {
          whatsappDispatch = {
            status: "sent_via_api",
            detail: `Certificate notification sent via WhatsApp API to +${normalizedWa}.`,
            waLink,
          };
        }
      } catch {
        // Keep ready_for_whatsapp fallback
      }
    }

    const certificate: CertificateRecord = saveCertificate({
      certificateId: certNumber,
      userEmail: session.email,
      courseId: course.id,
      courseTitle: course.title,
      fullName,
      fatherName,
      aadharNo: maskedAadhar,
      whatsappNo: `+${normalizedWa}`,
      email,
      score,
      totalQuestions,
      passed: true,
      issuedAt: nowIso,
      whatsappDispatch,
      emailDispatch,
    });

    const existingCerts = cookieState.certificates.filter(
      (c) => c.certificateId !== certificate.certificateId
    );
    const stateToken = signStudentStateToken({
      email: session.email,
      enrollments: cookieState.enrollments,
      completedChapters: Array.from(
        new Set([...cookieState.completedChapters, ...completed])
      ),
      certificates: [...existingCerts, certificate],
    });

    const res = NextResponse.json({
      passed: true,
      score,
      totalQuestions,
      review: qaItems,
      certificate,
      sheetSync: { studentSheetSync, qaSheetSync },
    });
    res.cookies.set(STATE_COOKIE_NAME, stateToken, stateCookieOptions());
    return res;
  } catch {
    return NextResponse.json(
      { error: "Failed to process certification submission." },
      { status: 500 }
    );
  }
}
