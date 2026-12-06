"use client";

import { useSyncExternalStore } from "react";

/**
 * The student portal's data, kept in this browser only (localStorage).
 * It is a working stand-in so the sign-in, dashboard and admin screens can be
 * reviewed before the backend exists. Nothing here is sent anywhere.
 *
 * BACKEND-LATER: replace this file with real accounts. Every function below maps
 * to one API call; the screens do not need to change.
 */

export interface Student {
  id: string;
  name: string;
  email: string;
  /** Student phone number, collected at sign-up. */
  phone: string;
  grade: string;
  school: string;
  bio: string;
  interests: string[];
  /** A data URL picked on this device. BACKEND-LATER: an uploaded file. */
  photo: string | null;
  /** Profile banner: a preset id from `bannerPresets`, or a data URL of an uploaded image. */
  banner: string;
  /** How the account signs in. */
  provider: "password" | "google";
  /** False until the profile set-up page has been completed. */
  onboarded: boolean;
  /** Appear in the Students directory so other Leapstar students can find and connect with me. Off until chosen. */
  directoryVisible: boolean;
  /** Other students, by id: a request I sent ("pending") or an accepted one ("connected"). */
  connections: Record<string, "pending" | "connected">;
  /** "I agree to Leapstar featuring me on social media and the website." */
  socialMediaConsent: boolean;
  /** When the box was last ticked or cleared (ISO time). */
  socialMediaConsentAt: string;
  /** Version of the Terms accepted at sign-up, and when. */
  termsVersion: string;
  termsAcceptedAt: string;
  /** Show my first name to other students who attended the same session. Off unless the student turns it on. */
  showToClassmates: boolean;
  /** Event ids. An admin marks attendance; students cannot edit this. */
  attended: string[];
  /** Ids of volunteer roles the student raised a hand for. */
  volunteer: string[];
  /** True while `attended` is filled with sample sessions for the preview. */
  sampleData: boolean;
}

export type RequestStatus = "pending" | "approved" | "denied";
export interface ContactRequest {
  id: string;
  studentId: string;
  studentName: string;
  speakerId: string;
  eventId: string;
  who: string;
  why: string;
  parentEmail: string;
  status: RequestStatus;
  createdAt: string;
  decidedAt?: string;
}

export interface EventSignup {
  eventId: string;
  name: string;
  email: string;
  phone: string;
  socialMediaConsent: boolean;
  socialMediaConsentAt: string;
  createdAt: string;
}

export interface DraftEvent {
  id: string;
  series: string;
  headline: string;
  subline: string;
  speakerName: string;
  speakerRole: string;
  date: string;
  time: string;
  venue: string;
  flyer: string | null;
  createdAt: string;
}

export interface PortalState {
  student: Student | null;
  /** Every account created on this device, by email, so signing out and back in keeps the profile. */
  accounts: Record<string, Student>;
  requests: ContactRequest[];
  signups: EventSignup[];
  drafts: DraftEvent[];
}

export const TERMS_VERSION = "draft-2026-12";
const KEY = "leapstar-portal-v1";
const EMPTY: PortalState = { student: null, accounts: {}, requests: [], signups: [], drafts: [] };
const DEFAULTS = { banner: "navy", provider: "password", onboarded: true, directoryVisible: false, connections: {} } as const;

let cache: PortalState | null = null;
const listeners = new Set<() => void>();

function read(): PortalState {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(KEY);
    cache = raw ? { ...EMPTY, ...(JSON.parse(raw) as Partial<PortalState>) } : EMPTY;
    // Accounts saved by an earlier version of this preview lack the newer fields.
    if (cache.student) {
      const student = { ...DEFAULTS, ...cache.student };
      cache = { ...cache, student, accounts: { [student.email.toLowerCase()]: student, ...cache.accounts } };
    }
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(next: PortalState) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage full or blocked: keep working from memory for this visit.
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

/** `undefined` while the page is still loading on the server or before hydration. */
export function usePortal(): PortalState | undefined {
  return useSyncExternalStore(subscribe, read, () => undefined as unknown as PortalState) as PortalState | undefined;
}

const now = () => new Date().toISOString();
const uid = () => Math.random().toString(36).slice(2, 10);

export interface SignUpInput {
  name: string;
  email: string;
  provider: Student["provider"];
  /** Photo from the Google account, when there is one. */
  photo?: string | null;
  /** Sessions to pre-fill so the dashboard can be reviewed. */
  sampleAttended: string[];
}

/** True when an account with this email exists on this device. */
export function hasAccount(email: string) {
  return Boolean(read().accounts[email.toLowerCase()]);
}

/** Create an account. The profile details are filled in on the set-up page that follows. */
export function signUp(input: SignUpInput): Student {
  const t = now();
  const student: Student = {
    id: uid(),
    name: input.name,
    email: input.email.toLowerCase(),
    phone: "",
    grade: "",
    school: "",
    bio: "",
    interests: [],
    photo: input.photo ?? null,
    banner: "navy",
    provider: input.provider,
    onboarded: false,
    directoryVisible: false,
    connections: {},
    socialMediaConsent: false,
    socialMediaConsentAt: t,
    termsVersion: TERMS_VERSION,
    termsAcceptedAt: t,
    showToClassmates: false,
    attended: input.sampleAttended,
    volunteer: [],
    sampleData: input.sampleAttended.length > 0,
  };
  const s = read();
  write({ ...s, student, accounts: { ...s.accounts, [student.email]: student } });
  return student;
}

/** Sign in to an existing account. Returns false when there is none for this email. */
export function signIn(email: string): boolean {
  const s = read();
  const found = s.accounts[email.toLowerCase()];
  if (!found) return false;
  write({ ...s, student: { ...DEFAULTS, ...found } });
  return true;
}

export function signOut() {
  write({ ...read(), student: null });
}

export function updateStudent(patch: Partial<Student>) {
  const s = read();
  if (!s.student) return;
  const next = { ...s.student, ...patch };
  if (patch.socialMediaConsent !== undefined && patch.socialMediaConsent !== s.student.socialMediaConsent) next.socialMediaConsentAt = now();
  write({ ...s, student: next, accounts: { ...s.accounts, [next.email]: next } });
}

export function toggleVolunteer(roleId: string) {
  const s = read();
  if (!s.student) return;
  const has = s.student.volunteer.includes(roleId);
  updateStudent({ volunteer: has ? s.student.volunteer.filter((r) => r !== roleId) : [...s.student.volunteer, roleId] });
}

/** Send, cancel or (in this preview) accept a connection with another student. */
export function setConnection(otherId: string, state: "pending" | "connected" | null) {
  const s = read();
  if (!s.student) return;
  const connections = { ...s.student.connections };
  if (state) connections[otherId] = state;
  else delete connections[otherId];
  updateStudent({ connections });
}

export function requestContact(input: Pick<ContactRequest, "speakerId" | "eventId" | "who" | "why" | "parentEmail">) {
  const s = read();
  if (!s.student) return;
  const req: ContactRequest = { ...input, id: uid(), studentId: s.student.id, studentName: s.student.name, status: "pending", createdAt: now() };
  write({ ...s, requests: [req, ...s.requests.filter((r) => !(r.studentId === req.studentId && r.speakerId === req.speakerId))] });
}

export function decideRequest(id: string, status: RequestStatus) {
  const s = read();
  write({ ...s, requests: s.requests.map((r) => (r.id === id ? { ...r, status, decidedAt: now() } : r)) });
}

export function addSignup(input: Omit<EventSignup, "createdAt" | "socialMediaConsentAt">) {
  const s = read();
  const t = now();
  write({ ...s, signups: [{ ...input, createdAt: t, socialMediaConsentAt: t }, ...s.signups] });
}

export function addDraft(input: Omit<DraftEvent, "id" | "createdAt">) {
  const s = read();
  write({ ...s, drafts: [{ ...input, id: uid(), createdAt: now() }, ...s.drafts] });
}

export function removeDraft(id: string) {
  const s = read();
  write({ ...s, drafts: s.drafts.filter((d) => d.id !== id) });
}

export function resetPortal() {
  write(EMPTY);
}
