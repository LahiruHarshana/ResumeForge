import type { ResumeData } from "@/types/resume";
import { scoreResume } from "@/lib/ats/scorer";

export function improveBulletLocally(bullet: string) {
  const clean = bullet.replace(/^[-•]\s*/, "").trim();
  if (!clean) return "Improved a key workflow by clarifying goals, collaborating with stakeholders, and documenting measurable outcomes.";
  const startsStrong = /^(built|improved|led|designed|created|optimized|reduced|delivered|launched)/i.test(clean);
  return startsStrong ? clean : `Improved ${clean.charAt(0).toLowerCase()}${clean.slice(1)} while tracking measurable business impact.`;
}

export function generateSummaryLocally(data: ResumeData, targetRole?: string) {
  const skills = data.skills.flatMap((group) => group.items).slice(0, 6).join(", ");
  return `${data.personalInfo.title || targetRole || "Professional"} with hands-on experience in ${skills || "cross-functional delivery"}. Skilled at turning ambiguous goals into reliable outcomes through clear communication, structured execution, and continuous improvement. Brings measurable impact across projects, collaboration, and user-focused problem solving.`;
}

export function generateInterviewQuestionsLocally(data: ResumeData) {
  return [
    `Walk me through your experience as a ${data.personalInfo.title || "candidate"}.`,
    "Tell me about a project where you improved a measurable outcome.",
    "Which technical decision from your resume would you make differently now?",
    "Describe a time you handled unclear requirements.",
    "How would you explain your strongest project to a non-technical stakeholder?"
  ];
}

export function generateJobMatchLocally(data: ResumeData, jobDescription: string) {
  const result = scoreResume(data, jobDescription);
  return {
    matchScore: result.breakdown.keywords * 4,
    matchedKeywords: result.matchedKeywords,
    missingKeywords: result.missingKeywords,
    suggestions: result.suggestions,
    improvedSummary: generateSummaryLocally(data)
  };
}
