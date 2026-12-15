"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type { CertificateRecord, EnrollmentRecord } from "@/lib/store";

export interface AuthUser {
  name: string;
  email: string;
  avatar?: string;
}

interface RazorpayOrderData {
  mode: "live" | "payment_link" | "sandbox";
  keyId: string;
  orderId: string;
  amount: number;
  currency: string;
  courseTitle: string;
  studentName: string;
  studentEmail: string;
  paymentLink: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  enrollments: EnrollmentRecord[];
  completedChapters: string[];
  certificates: CertificateRecord[];
  loading: boolean;
  isEnrolledIn: (courseId: string) => boolean;
  refreshSession: () => Promise<void>;
  signOut: () => Promise<void>;
  openAuthModal: (afterAuthCourseId?: string) => void;
  closeAuthModal: () => void;
  authModalOpen: boolean;
  startEnrollmentCheckout: (courseId: string) => Promise<void>;
  sandboxOrder: RazorpayOrderData | null;
  sandboxCourseId: string | null;
  closeSandboxModal: () => void;
  completeSandboxPayment: (paymentRef?: string) => Promise<boolean>;
  markChapterDone: (courseId: string, chapterId: string) => Promise<void>;
  completeAllChapters: (courseId: string) => Promise<void>;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") return resolve(false);
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [enrollments, setEnrollments] = useState<EnrollmentRecord[]>([]);
  const [completedChapters, setCompletedChapters] = useState<string[]>([]);
  const [certificates, setCertificates] = useState<CertificateRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const pendingCourseRef = useRef<string | null>(null);

  const [sandboxOrder, setSandboxOrder] = useState<RazorpayOrderData | null>(null);
  const [sandboxCourseId, setSandboxCourseId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 4000);
  }, []);

  const refreshSession = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/session", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as {
        user: AuthUser | null;
        enrollments: EnrollmentRecord[];
        completedChapters: string[];
        certificates: CertificateRecord[];
      };
      setUser(data.user);
      setEnrollments(data.enrollments || []);
      setCompletedChapters(data.completedChapters || []);
      setCertificates(data.certificates || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshSession();
  }, [refreshSession]);

  const isEnrolledIn = useCallback(
    (courseId: string) => enrollments.some((e) => e.courseId === courseId),
    [enrollments]
  );

  const signOut = useCallback(async () => {
    await fetch("/api/auth/session", { method: "DELETE" });
    setUser(null);
    setEnrollments([]);
    setCompletedChapters([]);
    setCertificates([]);
    showToast("Signed out successfully.");
  }, [showToast]);

  const startEnrollmentCheckout = useCallback(
    async (courseId: string) => {
      if (!user) {
        pendingCourseRef.current = courseId;
        setAuthModalOpen(true);
        return;
      }

      const orderRes = await fetch("/api/razorpay/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId }),
      });

      const data = (await orderRes.json()) as RazorpayOrderData & {
        alreadyEnrolled?: boolean;
        error?: string;
      };

      if (!orderRes.ok) {
        showToast(data.error || "Unable to start Razorpay checkout.");
        return;
      }

      if (data.alreadyEnrolled) {
        await refreshSession();
        showToast("You already own this course! All chapters are unlocked.");
        return;
      }

      if (data.mode === "live") {
        const loaded = await loadRazorpayScript();
        if (!loaded || !window.Razorpay) {
          showToast("Failed to load Razorpay Checkout script. Please check internet.");
          return;
        }
        const rzp = new window.Razorpay({
          key: data.keyId,
          amount: data.amount,
          currency: data.currency,
          name: "Drishti Computer Education Hasimara",
          description: `${data.courseTitle} — One-Time Access (₹499)`,
          order_id: data.orderId,
          prefill: {
            name: data.studentName,
            email: data.studentEmail,
          },
          theme: {
            color: "#2563EB",
          },
          handler: async (response: {
            razorpay_order_id: string;
            razorpay_payment_id: string;
            razorpay_signature: string;
          }) => {
            const verifyRes = await fetch("/api/razorpay/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                courseId,
                mode: "live",
                ...response,
              }),
            });
            if (verifyRes.ok) {
              await refreshSession();
              showToast("Payment verified! All course chapters unlocked.");
            } else {
              showToast("Payment verification failed. Please contact support.");
            }
          },
        });
        rzp.open();
      } else {
        setSandboxOrder(data);
        setSandboxCourseId(courseId);
      }
    },
    [user, refreshSession, showToast]
  );

  // If user signed in to unlock a course, continue directly into checkout
  useEffect(() => {
    if (user && pendingCourseRef.current && !authModalOpen) {
      const target = pendingCourseRef.current;
      pendingCourseRef.current = null;
      if (!isEnrolledIn(target)) {
        void startEnrollmentCheckout(target);
      }
    }
  }, [user, authModalOpen, isEnrolledIn, startEnrollmentCheckout]);

  const openAuthModal = useCallback((afterAuthCourseId?: string) => {
    pendingCourseRef.current = afterAuthCourseId || null;
    setAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setAuthModalOpen(false);
  }, []);

  const closeSandboxModal = useCallback(() => {
    setSandboxOrder(null);
    setSandboxCourseId(null);
  }, []);

  const completeSandboxPayment = useCallback(async (paymentRef?: string): Promise<boolean> => {
    if (!sandboxOrder || !sandboxCourseId) return false;
    const verifyRes = await fetch("/api/razorpay/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        courseId: sandboxCourseId,
        mode: sandboxOrder.mode === "payment_link" ? "payment_link" : "sandbox",
        razorpay_order_id: sandboxOrder.orderId,
        razorpay_payment_id: paymentRef?.trim() || `pay_rzp_${Date.now().toString(36)}`,
      }),
    });
    if (verifyRes.ok) {
      await refreshSession();
      setSandboxOrder(null);
      setSandboxCourseId(null);
      showToast("₹499 Razorpay payment recorded & saved to Google Sheets! All chapters unlocked.");
      return true;
    } else {
      const err = (await verifyRes.json()) as { error?: string };
      showToast(err.error || "Could not verify payment reference.");
      return false;
    }
  }, [sandboxOrder, sandboxCourseId, refreshSession, showToast]);

  const markChapterDone = useCallback(
    async (courseId: string, chapterId: string) => {
      if (!user) {
        openAuthModal();
        return;
      }
      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId, chapterId }),
      });
      if (res.ok) {
        const data = (await res.json()) as { completedChapters: string[] };
        setCompletedChapters(data.completedChapters);
        showToast("Chapter marked as completed!");
      } else {
        const err = (await res.json()) as { error?: string };
        showToast(err.error || "Could not update chapter progress.");
      }
    },
    [user, openAuthModal, showToast]
  );

  const completeAllChapters = useCallback(
    async (courseId: string) => {
      if (!user) return;
      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId, completeAll: true }),
      });
      if (res.ok) {
        const data = (await res.json()) as { completedChapters: string[] };
        setCompletedChapters(data.completedChapters);
        showToast("All chapters completed! Certification & 15-MCQ Exam unlocked.");
      }
    },
    [user, showToast]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        enrollments,
        completedChapters,
        certificates,
        loading,
        isEnrolledIn,
        refreshSession,
        signOut,
        openAuthModal,
        closeAuthModal,
        authModalOpen,
        startEnrollmentCheckout,
        sandboxOrder,
        sandboxCourseId,
        closeSandboxModal,
        completeSandboxPayment,
        markChapterDone,
        completeAllChapters,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
