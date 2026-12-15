import fs from "node:fs";
import os from "node:os";
import path from "node:path";

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  authProvider: "google";
  createdAt: string;
}

export interface EnrollmentRecord {
  id: string;
  userEmail: string;
  courseId: string;
  amountInr: number;
  paymentId: string;
  orderId: string;
  paymentMode: "razorpay" | "payment_link" | "sandbox";
  paidAt: string;
}

export interface ProgressRecord {
  userEmail: string;
  courseId: string;
  completedChapterIds: string[];
  updatedAt: string;
}

export interface CertificateRecord {
  certificateId: string;
  userEmail: string;
  courseId: string;
  courseTitle: string;
  fullName: string;
  fatherName: string;
  aadharNo: string;
  whatsappNo: string;
  email: string;
  score: number;
  totalQuestions: number;
  passed: boolean;
  issuedAt: string;
  whatsappDispatch: {
    status: "sent_via_api" | "ready_for_whatsapp";
    detail: string;
    waLink: string;
  };
  emailDispatch: {
    status: "sent_via_api" | "queued_local_receipt";
    detail: string;
  };
}

export interface QaSubmissionEntry {
  id: string;
  submittedAt: string;
  studentName: string;
  googleEmail: string;
  courseTitle: string;
  certificateId: string;
  score: number;
  totalQuestions: number;
  passed: boolean;
  items: {
    questionNumber: number;
    module: string;
    questionText: string;
    studentAnswer: string;
    correctAnswer: string;
    isCorrect: boolean;
  }[];
}

export interface WaitlistRecord {
  email: string;
  whatsappNo?: string;
  courseId: string;
  createdAt: string;
}

export interface DatabaseSchema {
  users: UserRecord[];
  enrollments: EnrollmentRecord[];
  progress: ProgressRecord[];
  certificates: CertificateRecord[];
  qaSubmissions: QaSubmissionEntry[];
  waitlist: WaitlistRecord[];
}

const DEFAULT_DB: DatabaseSchema = {
  users: [],
  enrollments: [],
  progress: [],
  certificates: [],
  qaSubmissions: [],
  waitlist: [],
};

// On Vercel, process.cwd() is read-only; use os.tmpdir() (/tmp) automatically
const DB_PATH = process.env.VERCEL
  ? path.join(os.tmpdir(), "drishti-hasimara-db.json")
  : path.join(process.cwd(), "data", "db.json");

const globalForStore = globalThis as unknown as {
  __drishtiDb?: DatabaseSchema;
};

function readDb(): DatabaseSchema {
  if (globalForStore.__drishtiDb) {
    return globalForStore.__drishtiDb;
  }

  try {
    if (fs.existsSync(DB_PATH)) {
      const raw = fs.readFileSync(DB_PATH, "utf-8");
      const parsed = JSON.parse(raw) as Partial<DatabaseSchema>;
      const db: DatabaseSchema = {
        users: parsed.users ?? [],
        enrollments: parsed.enrollments ?? [],
        progress: parsed.progress ?? [],
        certificates: parsed.certificates ?? [],
        qaSubmissions: parsed.qaSubmissions ?? [],
        waitlist: parsed.waitlist ?? [],
      };
      globalForStore.__drishtiDb = db;
      return db;
    }
  } catch {
    // Fall back to default empty store
  }

  globalForStore.__drishtiDb = structuredClone(DEFAULT_DB);
  return globalForStore.__drishtiDb;
}

function writeDb(db: DatabaseSchema): void {
  globalForStore.__drishtiDb = db;
  try {
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), "utf-8");
  } catch {
    // Keep in-memory store if disk write is unavailable
  }
}

export function getAllDatabaseRecords(): DatabaseSchema {
  return readDb();
}

export function upsertUser(input: {
  name: string;
  email: string;
  avatar?: string;
}): UserRecord {
  const db = readDb();
  const normalizedEmail = input.email.trim().toLowerCase();
  const existing = db.users.find((u) => u.email === normalizedEmail);
  if (existing) {
    existing.name = input.name.trim() || existing.name;
    if (input.avatar) existing.avatar = input.avatar;
    writeDb(db);
    return existing;
  }

  const created: UserRecord = {
    id: `usr_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
    name: input.name.trim(),
    email: normalizedEmail,
    avatar: input.avatar,
    authProvider: "google",
    createdAt: new Date().toISOString(),
  };
  db.users.push(created);
  writeDb(db);
  return created;
}

export function getUserByEmail(email: string): UserRecord | null {
  const db = readDb();
  return db.users.find((u) => u.email === email.trim().toLowerCase()) ?? null;
}

export function getEnrollmentsForUser(email: string): EnrollmentRecord[] {
  const db = readDb();
  return db.enrollments.filter((e) => e.userEmail === email.trim().toLowerCase());
}

export function isUserEnrolled(email: string, courseId: string): boolean {
  const db = readDb();
  return db.enrollments.some(
    (e) => e.userEmail === email.trim().toLowerCase() && e.courseId === courseId
  );
}

export function recordEnrollment(input: {
  userEmail: string;
  courseId: string;
  amountInr: number;
  paymentId: string;
  orderId: string;
  paymentMode: "razorpay" | "payment_link" | "sandbox";
}): EnrollmentRecord {
  const db = readDb();
  const normalizedEmail = input.userEmail.trim().toLowerCase();
  const existing = db.enrollments.find(
    (e) => e.userEmail === normalizedEmail && e.courseId === input.courseId
  );
  if (existing) return existing;

  const created: EnrollmentRecord = {
    id: `enr_${Date.now().toString(36)}`,
    userEmail: normalizedEmail,
    courseId: input.courseId,
    amountInr: input.amountInr,
    paymentId: input.paymentId,
    orderId: input.orderId,
    paymentMode: input.paymentMode,
    paidAt: new Date().toISOString(),
  };
  db.enrollments.push(created);
  writeDb(db);
  return created;
}

export function getCompletedChapters(email: string, courseId: string): string[] {
  const db = readDb();
  const record = db.progress.find(
    (p) => p.userEmail === email.trim().toLowerCase() && p.courseId === courseId
  );
  return record?.completedChapterIds ?? [];
}

export function markChapterCompleted(
  email: string,
  courseId: string,
  chapterId: string
): string[] {
  const db = readDb();
  const normalizedEmail = email.trim().toLowerCase();
  let record = db.progress.find(
    (p) => p.userEmail === normalizedEmail && p.courseId === courseId
  );
  if (!record) {
    record = {
      userEmail: normalizedEmail,
      courseId,
      completedChapterIds: [],
      updatedAt: new Date().toISOString(),
    };
    db.progress.push(record);
  }
  if (!record.completedChapterIds.includes(chapterId)) {
    record.completedChapterIds.push(chapterId);
  }
  record.updatedAt = new Date().toISOString();
  writeDb(db);
  return record.completedChapterIds;
}

export function markAllChaptersCompleted(
  email: string,
  courseId: string,
  chapterIds: string[]
): string[] {
  const db = readDb();
  const normalizedEmail = email.trim().toLowerCase();
  let record = db.progress.find(
    (p) => p.userEmail === normalizedEmail && p.courseId === courseId
  );
  if (!record) {
    record = {
      userEmail: normalizedEmail,
      courseId,
      completedChapterIds: [...chapterIds],
      updatedAt: new Date().toISOString(),
    };
    db.progress.push(record);
  } else {
    const merged = new Set([...record.completedChapterIds, ...chapterIds]);
    record.completedChapterIds = Array.from(merged);
    record.updatedAt = new Date().toISOString();
  }
  writeDb(db);
  return record.completedChapterIds;
}

export function saveCertificate(cert: CertificateRecord): CertificateRecord {
  const db = readDb();
  const idx = db.certificates.findIndex(
    (c) => c.userEmail === cert.userEmail && c.courseId === cert.courseId
  );
  if (idx >= 0) {
    db.certificates[idx] = cert;
  } else {
    db.certificates.push(cert);
  }
  writeDb(db);
  return cert;
}

export function getCertificatesForUser(email: string): CertificateRecord[] {
  const db = readDb();
  return db.certificates.filter((c) => c.userEmail === email.trim().toLowerCase());
}

export function saveQaSubmission(entry: QaSubmissionEntry): QaSubmissionEntry {
  const db = readDb();
  db.qaSubmissions.push(entry);
  writeDb(db);
  return entry;
}

export function addWaitlistEntry(input: {
  email: string;
  whatsappNo?: string;
  courseId: string;
}): WaitlistRecord {
  const db = readDb();
  const normalizedEmail = input.email.trim().toLowerCase();
  const existing = db.waitlist.find(
    (w) => w.email === normalizedEmail && w.courseId === input.courseId
  );
  if (existing) return existing;

  const entry: WaitlistRecord = {
    email: normalizedEmail,
    whatsappNo: input.whatsappNo?.trim(),
    courseId: input.courseId,
    createdAt: new Date().toISOString(),
  };
  db.waitlist.push(entry);
  writeDb(db);
  return entry;
}
