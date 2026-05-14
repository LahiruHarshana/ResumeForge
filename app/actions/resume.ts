"use server";

/**
 * Server actions for resume CRUD.
 * Currently wraps the localStorage-backed local-db so the calling API
 * is ready to swap for real DB calls once Supabase is wired up.
 */

import type { ResumeData } from "@/types/resume";

// NOTE: These are thin stubs.  The real implementation lives in
// lib/local-db.ts (localStorage) for the demo build.  Swap these for
// Drizzle/Supabase queries when you connect the database.

export async function createResumeAction(
  title: string,
  templateId: string
): Promise<{ id: string }> {
  // Called server-side in a real deployment; in demo mode the client
  // calls local-db directly so this just returns a placeholder.
  return { id: crypto.randomUUID() };
}

export async function saveResumeAction(
  id: string,
  payload: {
    data: ResumeData;
    templateId: string;
    themeId: string;
    atsScore?: number;
  },
  versionMessage?: string
): Promise<void> {
  // Real implementation: await db.update(resumes).set({ ... }).where(eq(resumes.id, id))
  void id;
  void payload;
  void versionMessage;
}

export async function deleteResumeAction(id: string): Promise<void> {
  void id;
}

export async function duplicateResumeAction(id: string): Promise<{ id: string }> {
  void id;
  return { id: crypto.randomUUID() };
}

export async function updatePublicSettingsAction(
  id: string,
  isPublic: boolean,
  slug: string
): Promise<void> {
  void id;
  void isPublic;
  void slug;
}
