import type { ResumeTemplate } from "@/types/template";

export const templates: ResumeTemplate[] = [
  { id: "modern-professional", name: "Modern Professional", category: "modern", atsRating: 92, description: "Balanced layout with clear section hierarchy." },
  { id: "minimal-ats", name: "Minimal ATS", category: "ats", atsRating: 98, description: "Plain, parser-friendly resume for online applications." },
  { id: "technical-developer", name: "Technical Developer", category: "technical", atsRating: 94, description: "Emphasizes skills, projects, and measurable technical impact." },
  { id: "executive-classic", name: "Executive Classic", category: "executive", atsRating: 90, description: "Traditional layout for senior and leadership roles." },
  { id: "student-graduate", name: "Student Graduate", category: "student", atsRating: 93, description: "Highlights education, projects, internships, and early experience." }
];

export function getTemplate(id: string) {
  return templates.find((template) => template.id === id) ?? templates[0];
}
