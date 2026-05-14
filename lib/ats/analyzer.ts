import type { ResumeData } from "@/types/resume";

export function flattenResume(data: ResumeData) {
  const parts = [
    Object.values(data.personalInfo).join(" "),
    data.summary,
    data.experience.flatMap((item) => [item.role, item.company, item.bullets.join(" ")]).join(" "),
    data.education.flatMap((item) => [item.degree, item.institution, item.details]).join(" "),
    data.skills.flatMap((group) => [group.category, ...group.items]).join(" "),
    data.projects.flatMap((item) => [item.name, item.description, item.technologies.join(" "), item.bullets.join(" ")]).join(" "),
    data.certifications.map((item) => `${item.name} ${item.issuer}`).join(" "),
    data.languages.map((item) => `${item.name} ${item.level}`).join(" ")
  ];
  return parts.filter(Boolean).join("\n");
}

export function readabilityScore(text: string) {
  const words = text.split(/\s+/).filter(Boolean).length;
  const sentences = Math.max(1, text.split(/[.!?]+/).filter(Boolean).length);
  const avg = words / sentences;
  if (avg < 10) return 7;
  if (avg < 22) return 10;
  if (avg < 30) return 7;
  return 5;
}
