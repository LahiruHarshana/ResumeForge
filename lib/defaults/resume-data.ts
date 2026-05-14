import type { ResumeData } from "@/types/resume";
import { uid } from "@/lib/utils";

export const defaultSectionOrder = [
  "summary",
  "experience",
  "projects",
  "skills",
  "education",
  "certifications",
  "languages",
  "awards",
  "publications",
  "customSections"
];

export function createDefaultResumeData(): ResumeData {
  return {
    personalInfo: {
      fullName: "Alex Morgan",
      title: "Software Engineer",
      email: "alex@example.com",
      phone: "+1 555 0182",
      location: "Remote",
      website: "alexmorgan.dev",
      linkedin: "linkedin.com/in/alexmorgan",
      github: "github.com/alexmorgan"
    },
    summary:
      "Product-minded software engineer with experience building responsive web applications, improving performance, and collaborating across design, product, and engineering teams.",
    experience: [
      {
        id: uid("exp"),
        company: "Northstar Labs",
        role: "Frontend Engineer",
        location: "Remote",
        startDate: "2023",
        endDate: "Present",
        current: true,
        bullets: [
          "Built reusable React components that reduced implementation time by 30%.",
          "Improved page load performance by 42% through bundle analysis and image optimization.",
          "Collaborated with product managers to ship dashboard workflows used by 12,000 monthly users."
        ]
      }
    ],
    education: [
      {
        id: uid("edu"),
        institution: "State University",
        degree: "BSc in Computer Science",
        location: "Austin, TX",
        startDate: "2018",
        endDate: "2022",
        details: "Coursework: data structures, distributed systems, human-computer interaction."
      }
    ],
    skills: [
      { id: uid("skill"), category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
      { id: uid("skill"), category: "Backend", items: ["Node.js", "PostgreSQL", "REST APIs"] }
    ],
    projects: [
      {
        id: uid("proj"),
        name: "Hiring Insights Dashboard",
        description: "Analytics dashboard for tracking applicant funnel health.",
        link: "github.com/alexmorgan/hiring-insights",
        bullets: ["Designed live charts and export workflows for recruiting teams."],
        technologies: ["Next.js", "PostgreSQL", "Recharts"]
      }
    ],
    certifications: [],
    languages: [{ id: uid("lang"), name: "English", level: "Fluent" }],
    awards: [],
    publications: [],
    customSections: [],
    sectionOrder: defaultSectionOrder
  };
}

export function normalizeResumeData(data: Partial<ResumeData> | undefined | null): ResumeData {
  const defaults = createDefaultResumeData();
  const source = data ?? {};

  return {
    ...defaults,
    ...source,
    personalInfo: {
      ...defaults.personalInfo,
      ...source.personalInfo,
    },
    summary: source.summary ?? defaults.summary,
    experience: source.experience ?? defaults.experience,
    education: source.education ?? defaults.education,
    skills: source.skills ?? defaults.skills,
    projects: source.projects ?? defaults.projects,
    certifications: source.certifications ?? defaults.certifications,
    languages: source.languages ?? defaults.languages,
    awards: source.awards ?? defaults.awards,
    publications: source.publications ?? defaults.publications,
    customSections: source.customSections ?? defaults.customSections,
    sectionOrder: source.sectionOrder?.length ? source.sectionOrder : defaults.sectionOrder,
  };
}
