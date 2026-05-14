import type { ResumeData } from "@/types/resume";
import type { ATSIssue, ATSScoreResult } from "@/types/ats";
import { actionVerbs } from "@/lib/ats/action-verbs";
import { flattenResume, readabilityScore } from "@/lib/ats/analyzer";
import { extractKeywords } from "@/lib/ats/keywords";
import { uid } from "@/lib/utils";
import { getTemplate } from "@/lib/templates/registry";

function issue(category: ATSIssue["category"], severity: ATSIssue["severity"], title: string, suggestion: string): ATSIssue {
  return { id: uid("issue"), category, severity, title, suggestion };
}

type ScoreOptions = {
  templateId?: string;
};

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function ratioScore(count: number, target: number, max: number) {
  return Math.round(clamp(count / target, 0, 1) * max);
}

export function scoreResume(data: ResumeData, jobDescription = "", options: ScoreOptions = {}): ATSScoreResult {
  const text = flattenResume(data).toLowerCase();
  const issues: ATSIssue[] = [];
  const template = getTemplate(options.templateId ?? data.sectionOrder[0] ?? "");
  const hasEmail = /\S+@\S+\.\S+/.test(data.personalInfo.email);
  const hasPhone = data.personalInfo.phone.trim().length >= 7;
  const hasName = data.personalInfo.fullName.trim().length > 1;
  const hasTitle = data.personalInfo.title.trim().length > 1;
  const hasLocation = data.personalInfo.location.trim().length > 1;
  const summaryWords = data.summary.split(/\s+/).filter(Boolean).length;
  const allBullets = [...data.experience.flatMap((x) => x.bullets), ...data.projects.flatMap((x) => x.bullets)].filter(Boolean);
  const strongVerbCount = allBullets.filter((bullet) => actionVerbs.includes(bullet.trim().split(/\s+/)[0]?.toLowerCase().replace(/[^a-z]/g, ""))).length;
  const metricCount = allBullets.filter((bullet) => /(\d+%|\$\d+|\d+x|\d+\+|\d+ users|\d+ hours|\d+ days)/i.test(bullet)).length;
  const skillCount = data.skills.flatMap((group) => group.items).filter(Boolean).length;
  const jobKeywords = jobDescription ? extractKeywords(jobDescription, 22) : [];
  const matchedKeywords = jobKeywords.filter((keyword) => text.includes(keyword.toLowerCase()));
  const missingKeywords = jobKeywords.filter((keyword) => !text.includes(keyword.toLowerCase()));

  if (!hasName) issues.push(issue("completeness", "high", "Missing name", "Add your full legal or preferred professional name."));
  if (!hasEmail) issues.push(issue("completeness", "high", "Missing valid email", "Use a professional email address recruiters can copy."));
  if (!hasPhone) issues.push(issue("completeness", "medium", "Missing phone", "Add a reachable phone number if appropriate for your region."));
  if (summaryWords < 18) issues.push(issue("content", "medium", "Summary is thin", "Add a 2-4 sentence summary with role, strengths, and impact."));
  if (data.experience.length === 0 && data.projects.length === 0) issues.push(issue("completeness", "high", "No experience or projects", "Add internships, projects, volunteer work, or freelance experience."));
  if (skillCount < 6) issues.push(issue("keywords", "low", "Skills section is light", "Add more relevant tools, methods, and role keywords."));
  if (strongVerbCount < Math.max(1, allBullets.length / 3)) issues.push(issue("content", "medium", "Weak bullet openings", "Start more bullets with action verbs like Built, Improved, Led, or Optimized."));
  if (metricCount < 2) issues.push(issue("content", "medium", "Not enough measurable impact", "Add numbers such as percent improved, users served, money saved, or time reduced."));
  if (missingKeywords.length > matchedKeywords.length && jobKeywords.length > 0) issues.push(issue("keywords", "medium", "Low job keyword match", "Naturally include relevant missing terms from the job description."));

  const templateFormatting = Math.round((template.atsRating / 100) * 20);
  const formatting = clamp(templateFormatting - (data.personalInfo.photo ? 4 : 0), 0, 20);
  const keywords = jobKeywords.length
    ? Math.round((matchedKeywords.length / Math.max(1, jobKeywords.length)) * 25)
    : clamp(12 + ratioScore(skillCount, 12, 8) + (hasTitle ? 3 : 0) + (data.experience.length || data.projects.length ? 2 : 0), 0, 25);
  const content = clamp(
    ratioScore(summaryWords, 45, 5) +
      ratioScore(allBullets.length, 6, 4) +
      ratioScore(strongVerbCount, Math.max(1, allBullets.length), 5) +
      ratioScore(metricCount, 4, 6),
    0,
    20
  );
  const completeness = clamp(
    (hasName ? 2 : 0) +
      (hasTitle ? 1 : 0) +
      (hasEmail ? 2 : 0) +
      (hasPhone ? 2 : 0) +
      (hasLocation ? 1 : 0) +
      (summaryWords ? 2 : 0) +
      (data.experience.length ? 2 : 0) +
      (skillCount ? 2 : 0) +
      (data.education.length ? 1 : 0),
    0,
    15
  );
  const readability = readabilityScore(flattenResume(data));
  const visibleSections = [
    data.summary,
    data.experience.length,
    data.projects.length,
    data.skills.length,
    data.education.length,
    data.certifications.length,
    data.languages.length,
  ].filter(Boolean).length;
  const structure = clamp(5 + ratioScore(visibleSections, 5, 5), 0, 10);
  const breakdown = { formatting, keywords, content, completeness, readability, structure };
  const score = Math.min(100, Object.values(breakdown).reduce((a, b) => a + b, 0));

  return {
    score,
    breakdown,
    issues,
    suggestions: issues.map((item) => item.suggestion).slice(0, 6),
    matchedKeywords,
    missingKeywords
  };
}
