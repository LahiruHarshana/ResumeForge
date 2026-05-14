"use client";

import { useEffect, useState } from "react";
import { saveResume } from "@/lib/local-db";
import { scoreResume } from "@/lib/ats/scorer";
import { useResumeStore } from "@/stores/resume-store";

export type SaveStatus = "saved" | "saving" | "dirty" | "error";

export function useAutoSave(resumeId: string) {
  const { data, templateId, themeId, isDirty, markSaved } = useResumeStore();
  const [status, setStatus] = useState<SaveStatus>("saved");

  async function save(message?: string) {
    setStatus("saving");
    try {
      const atsScore = scoreResume(data, "", { templateId }).score;
      saveResume(resumeId, { data, templateId, themeId, atsScore }, message);
      markSaved();
      setStatus("saved");
    } catch {
      setStatus("error");
    }
  }

  useEffect(() => {
    if (!isDirty) return;
    setStatus("dirty");
    const timer = window.setTimeout(() => void save(), 2500);
    return () => window.clearTimeout(timer);
  }, [data, templateId, themeId, isDirty]);

  return { status, save };
}
