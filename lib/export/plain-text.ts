import type { ResumeData } from "@/types/resume";

export function resumeToPlainText(data: ResumeData) {
  const lines = [
    data.personalInfo.fullName,
    data.personalInfo.title,
    [data.personalInfo.email, data.personalInfo.phone, data.personalInfo.location].filter(Boolean).join(" | "),
    "",
    "SUMMARY",
    data.summary,
    "",
    "EXPERIENCE",
    ...data.experience.flatMap((item) => [
      `${item.role} - ${item.company} (${item.startDate} - ${item.endDate})`,
      ...item.bullets.filter(Boolean).map((bullet) => `- ${bullet}`),
      ""
    ]),
    "PROJECTS",
    ...data.projects.flatMap((item) => [item.name, item.description, ...item.bullets.map((bullet) => `- ${bullet}`), ""]),
    "SKILLS",
    ...data.skills.map((group) => `${group.category}: ${group.items.join(", ")}`),
    "",
    "EDUCATION",
    ...data.education.map((item) => `${item.degree}, ${item.institution} (${item.startDate} - ${item.endDate})`)
  ];
  return lines.filter((line) => line !== undefined).join("\n");
}
