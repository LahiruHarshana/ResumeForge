import type { ResumeData } from "@/types/resume";
import { resumeSchema } from "@/lib/validation/resume-schema";

export function createResumeJson(data: ResumeData) {
  return JSON.stringify({ schema: "resumeforge.resume.v1", exportedAt: new Date().toISOString(), data }, null, 2);
}

export function parseResumeJson(value: string) {
  const parsed = JSON.parse(value);
  const data = parsed.data ?? parsed;
  return resumeSchema.parse(data) as ResumeData;
}
