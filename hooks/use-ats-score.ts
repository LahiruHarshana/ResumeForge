"use client";

import { useMemo } from "react";
import type { ResumeData } from "@/types/resume";
import { scoreResume } from "@/lib/ats/scorer";

export function useATSScore(data: ResumeData, jobDescription = "", templateId?: string) {
  return useMemo(() => scoreResume(data, jobDescription, { templateId }), [data, jobDescription, templateId]);
}
