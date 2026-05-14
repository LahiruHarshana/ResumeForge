import type { ResumeData } from "@/types/resume";

export function improveBulletPrompt(bullet: string, jobTitle?: string) {
  return `Improve this resume bullet for a ${jobTitle || "professional"} role. Keep it truthful, concise, and action-oriented. Do not invent metrics. Bullet: ${bullet}`;
}

export function summaryPrompt(data: ResumeData, targetRole?: string) {
  return `Write a 3 sentence resume summary for ${data.personalInfo.fullName || "the candidate"} targeting ${targetRole || data.personalInfo.title}. Use only this resume context: ${JSON.stringify(data).slice(0, 6000)}`;
}

export function coverLetterPrompt(data: ResumeData, jobDescription: string) {
  return `Draft a concise cover letter based only on this resume and job description. Resume: ${JSON.stringify(data).slice(0, 6000)} Job: ${jobDescription.slice(0, 4000)}`;
}
