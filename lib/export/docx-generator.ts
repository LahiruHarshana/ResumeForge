import { Document, HeadingLevel, Packer, Paragraph, TextRun } from "docx";
import type { ResumeData } from "@/types/resume";

function heading(text: string) {
  return new Paragraph({ text, heading: HeadingLevel.HEADING_2, spacing: { before: 220, after: 80 } });
}

export async function generateDocxBlob(data: ResumeData) {
  const children = [
    new Paragraph({ text: data.personalInfo.fullName, heading: HeadingLevel.TITLE }),
    new Paragraph({ text: [data.personalInfo.title, data.personalInfo.email, data.personalInfo.phone, data.personalInfo.location].filter(Boolean).join(" | ") }),
    heading("Summary"),
    new Paragraph(data.summary),
    heading("Experience"),
    ...data.experience.flatMap((item) => [
      new Paragraph({ children: [new TextRun({ text: `${item.role} - ${item.company}`, bold: true }), new TextRun(` (${item.startDate} - ${item.endDate})`)] }),
      ...item.bullets.filter(Boolean).map((bullet) => new Paragraph({ text: bullet, bullet: { level: 0 } }))
    ]),
    heading("Projects"),
    ...data.projects.flatMap((item) => [new Paragraph({ text: item.name, heading: HeadingLevel.HEADING_3 }), new Paragraph(item.description)]),
    heading("Skills"),
    ...data.skills.map((group) => new Paragraph(`${group.category}: ${group.items.join(", ")}`)),
    heading("Education"),
    ...data.education.map((item) => new Paragraph(`${item.degree}, ${item.institution} (${item.startDate} - ${item.endDate})`))
  ];

  const document = new Document({ sections: [{ children }] });
  return Packer.toBlob(document);
}
