export const APP_NAME = "ResumeForge";
export const APP_DESCRIPTION =
  "Free ATS-friendly resume builder. Build, score, export, and share professional resumes.";
export const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
export const AUTOSAVE_DEBOUNCE_MS = 2500;
export const MAX_VERSION_SNAPSHOTS = 8;
export const MAX_JOB_MATCHES = 10;
export const MAX_ANALYTICS_EVENTS = 200;

export const AI_RATE_LIMIT = 20;
export const AI_RATE_WINDOW_MS = 60_000;

export const SECTION_LABELS: Record<string, string> = {
  summary: "Summary",
  experience: "Experience",
  projects: "Projects",
  skills: "Skills",
  education: "Education",
  certifications: "Certifications",
  languages: "Languages",
  awards: "Awards",
  publications: "Publications",
  customSections: "Custom",
};

export const PDF_PAGE_SIZE = "A4" as const;

export const SUPPORTED_IMPORT_TYPES = {
  "application/pdf": [".pdf"],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [
    ".docx",
  ],
};
