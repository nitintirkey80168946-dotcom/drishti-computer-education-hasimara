import crypto from "node:crypto";
import { cookies } from "next/headers";
import type { CertificateRecord, EnrollmentRecord } from "@/lib/store";

export const SESSION_COOKIE_NAME = "drishti_session";
export const STATE_COOKIE_NAME = "drishti_state";

export interface SessionPayload {
  email: string;
  name: string;
  avatar?: string;
  exp: number;
}

export interface StudentStatePayload {
  email: string;
  enrollments: EnrollmentRecord[];
  completedChapters: string[];
  certificates: CertificateRecord[];
  exp: number;
}

function getSecret(): string {
  return process.env.AUTH_SECRET || "drishti-hasimara-local-dev-secret-2026";
}

function signPayload(data: unknown): string {
  const encoded = Buffer.from(JSON.stringify(data)).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

function verifyPayload<T extends { exp?: number }>(token: string | undefined): T | null {
  if (!token || !token.includes(".")) return null;
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac("sha256", getSecret())
    .update(encoded)
    .digest("base64url");

  try {
    const a = Buffer.from(sig);
    const b = Buffer.from(expectedSig);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      return null;
    }
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf-8")
    ) as T;
    if (parsed.exp && parsed.exp < Date.now()) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function signSessionToken(payload: Omit<SessionPayload, "exp">): string {
  return signPayload({
    ...payload,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 30, // 30 days
  });
}

export function verifySessionToken(token: string | undefined): SessionPayload | null {
  const parsed = verifyPayload<SessionPayload>(token);
  if (!parsed?.email) return null;
  return parsed;
}

export function signStudentStateToken(
  payload: Omit<StudentStatePayload, "exp">
): string {
  return signPayload({
    ...payload,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 90, // 90 days
  });
}

export async function getCurrentSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export async function getStudentStateCookie(
  email: string
): Promise<Omit<StudentStatePayload, "exp">> {
  const cookieStore = await cookies();
  const token = cookieStore.get(STATE_COOKIE_NAME)?.value;
  const parsed = verifyPayload<StudentStatePayload>(token);
  if (!parsed || parsed.email !== email.trim().toLowerCase()) {
    return {
      email: email.trim().toLowerCase(),
      enrollments: [],
      completedChapters: [],
      certificates: [],
    };
  }
  return {
    email: parsed.email,
    enrollments: parsed.enrollments || [],
    completedChapters: parsed.completedChapters || [],
    certificates: parsed.certificates || [],
  };
}

export function stateCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    maxAge: 60 * 60 * 24 * 90,
    secure: process.env.NODE_ENV === "production",
  };
}
