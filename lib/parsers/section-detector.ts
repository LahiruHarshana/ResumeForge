import type { ResumeData } from "@/types/resume";
import { createDefaultResumeData } from "@/lib/defaults/resume-data";
import { uid } from "@/lib/utils";

const SECTION_PATTERNS: Record<string, RegExp> = {
  summary: /^(summary|profile|objective|about me|professional summary)/i,
  experience: /^(experience|work experience|employment|career history|work history)/i,
  education: /^(education|academic|qualifications|degrees)/i,
  skills: /^(skills|technical skills|core competencies|expertise|technologies)/i,
  projects: /^(projects|personal projects|side projects|portfolio)/i,
  certifications: /^(certifications|certificates|licenses|accreditations)/i,
  languages: /^(languages|language skills)/i,
};

function extractEmail(text: string) {
  return text.match(/[\w.+%-]+@[\w.-]+\.[a-z]{2,}/i)?.[0] ?? "";
}

function extractPhone(text: string) {
  return text.match(/(\+?\d[\d\s().-]{6,15}\d)/)?.[0] ?? "";
}

function extractSection(lines: string[], pattern: RegExp): string[] {
  const start = lines.findIndex((l) => pattern.test(l));
  if (start === -1) return [];
  const end = lines.findIndex((l, i) => i > start && Object.values(SECTION_PATTERNS).some((p) => p.test(l)));
  return lines.slice(start + 1, end === -1 ? undefined : end);
}

export function detectResumeSections(text: string): ResumeData {
  const draft = createDefaultResumeData();
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

  // Header: name, title, contact
  draft.personalInfo.fullName = lines[0] ?? "";
  draft.personalInfo.title = lines[1] ?? "";
  draft.personalInfo.email = extractEmail(text);
  draft.personalInfo.phone = extractPhone(text);

  // Extract location (common patterns: City, State or Remote)
  const locationMatch = text.match(/\b([A-Z][a-zA-Z\s]+,\s*[A-Z]{2}|Remote|Hybrid|New York|Los Angeles|London|Sydney|Toronto)\b/);
  if (locationMatch) draft.personalInfo.location = locationMatch[0];

  // Summary
  const summaryLines = extractSection(lines, SECTION_PATTERNS.summary);
  if (summaryLines.length) draft.summary = summaryLines.join(" ");

  // Experience
  const expLines = extractSection(lines, SECTION_PATTERNS.experience);
  if (expLines.length) {
    draft.experience = [
      {
        id: uid("exp"),
        company: "",
        role: expLines[0] ?? "Imported role",
        startDate: "",
        endDate: "",
        bullets: expLines.slice(1, 8).map((l) => l.replace(/^[-•▪]\s*/, "")).filter(Boolean),
      },
    ];
  }

  // Education
  const eduLines = extractSection(lines, SECTION_PATTERNS.education);
  if (eduLines.length) {
    draft.education = [
      {
        id: uid("edu"),
        degree: eduLines[0] ?? "",
        institution: eduLines[1] ?? "",
        startDate: "",
        endDate: "",
        details: eduLines.slice(2, 4).join(" "),
      },
    ];
  }

  // Skills
  const skillLines = extractSection(lines, SECTION_PATTERNS.skills);
  if (skillLines.length) {
    draft.skills = [
      {
        id: uid("skill"),
        category: "Imported Skills",
        items: skillLines
          .join(", ")
          .split(/[,•|·\n]+/)
          .map((x) => x.trim())
          .filter((x) => x.length > 1 && x.length < 40),
      },
    ];
  }

  return draft;
}
