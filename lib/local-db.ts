"use client";

import type { JobMatch, ResumeData, ResumeRecord } from "@/types/resume";
import { createDefaultResumeData, normalizeResumeData } from "@/lib/defaults/resume-data";
import { uid, slugifyText } from "@/lib/utils";

const STORAGE_KEY = "resumeforge.records.v1";
const ANALYTICS_KEY = "resumeforge.analytics.v1";

type AnalyticsEvent = {
  id: string;
  resumeId: string;
  referrer: string;
  viewedAt: string;
};

function now() {
  return new Date().toISOString();
}

function read(): ResumeRecord[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return (JSON.parse(raw) as ResumeRecord[]).map((record) => ({
      ...record,
      data: normalizeResumeData(record.data),
      versions: record.versions ?? [],
      jobMatches: record.jobMatches ?? [],
      views: record.views ?? 0,
      isPublic: Boolean(record.isPublic),
    }));
  } catch {
    return [];
  }
}

function write(records: ResumeRecord[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

export const demoUser = {
  id: "demo-user",
  name: "Demo User",
  email: "demo@resumeforge.local"
};

export function ensureSeedResume() {
  const records = read();
  if (records.length > 0) return records;
  const seeded: ResumeRecord = {
    id: uid("resume"),
    userId: demoUser.id,
    title: "Software Engineer Resume",
    templateId: "modern-professional",
    themeId: "teal",
    data: createDefaultResumeData(),
    atsScore: 86,
    isPublic: true,
    publicSlug: "alex-morgan",
    views: 0,
    createdAt: now(),
    updatedAt: now(),
    versions: [],
    jobMatches: []
  };
  write([seeded]);
  return [seeded];
}

export function listResumes() {
  return ensureSeedResume().sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt));
}

export function getResume(id: string) {
  return ensureSeedResume().find((resume) => resume.id === id) ?? null;
}

export function getPublicResume(slug: string) {
  return ensureSeedResume().find((resume) => resume.isPublic && resume.publicSlug === slug) ?? null;
}

export function createResume(title: string, templateId = "modern-professional") {
  const records = ensureSeedResume();
  const record: ResumeRecord = {
    id: uid("resume"),
    userId: demoUser.id,
    title: title || "Untitled Resume",
    templateId,
    themeId: "teal",
    data: createDefaultResumeData(),
    isPublic: false,
    views: 0,
    createdAt: now(),
    updatedAt: now(),
    versions: [],
    jobMatches: []
  };
  write([record, ...records]);
  return record;
}

export function saveResume(id: string, payload: Partial<Pick<ResumeRecord, "title" | "templateId" | "themeId" | "data" | "atsScore">>, versionMessage?: string) {
  const records = ensureSeedResume();
  let saved: ResumeRecord | null = null;
  const next = records.map((resume) => {
    if (resume.id !== id) return resume;
    const updated: ResumeRecord = { ...resume, ...payload, updatedAt: now() };
    if (versionMessage && payload.data) {
      updated.versions = [{ id: uid("version"), message: versionMessage, data: payload.data as ResumeData, createdAt: now() }, ...resume.versions].slice(0, 8);
    }
    saved = updated;
    return updated;
  });
  write(next);
  return saved;
}

export function deleteResume(id: string) {
  write(ensureSeedResume().filter((resume) => resume.id !== id));
}

export function duplicateResume(id: string) {
  const original = getResume(id);
  if (!original) return null;
  const copy: ResumeRecord = {
    ...original,
    id: uid("resume"),
    title: `${original.title} Copy`,
    isPublic: false,
    publicSlug: undefined,
    createdAt: now(),
    updatedAt: now(),
    versions: [],
    views: 0
  };
  write([copy, ...ensureSeedResume()]);
  return copy;
}

export function updatePublicSettings(id: string, isPublic: boolean, slug: string) {
  return saveResume(id, { title: getResume(id)?.title }, undefined) && saveResumePublic(id, isPublic, slug);
}

function saveResumePublic(id: string, isPublic: boolean, slug: string) {
  const normalized = slugifyText(slug || "resume");
  const records = ensureSeedResume();
  let saved: ResumeRecord | null = null;
  const next = records.map((resume) => {
    if (resume.id !== id) return resume;
    saved = { ...resume, isPublic, publicSlug: normalized, updatedAt: now() };
    return saved;
  });
  write(next);
  return saved;
}

export function addJobMatch(id: string, match: Omit<JobMatch, "id" | "createdAt">) {
  const records = ensureSeedResume();
  const next = records.map((resume) =>
    resume.id === id
      ? { ...resume, jobMatches: [{ ...match, id: uid("match"), createdAt: now() }, ...resume.jobMatches].slice(0, 10) }
      : resume
  );
  write(next);
}

export function trackView(resumeId: string) {
  const events: AnalyticsEvent[] = JSON.parse(window.localStorage.getItem(ANALYTICS_KEY) ?? "[]");
  events.unshift({ id: uid("view"), resumeId, referrer: document.referrer || "Direct", viewedAt: now() });
  window.localStorage.setItem(ANALYTICS_KEY, JSON.stringify(events.slice(0, 200)));
  const records = ensureSeedResume();
  write(records.map((resume) => (resume.id === resumeId ? { ...resume, views: resume.views + 1 } : resume)));
}

export function listAnalytics() {
  if (typeof window === "undefined") return [] as AnalyticsEvent[];
  return JSON.parse(window.localStorage.getItem(ANALYTICS_KEY) ?? "[]") as AnalyticsEvent[];
}
