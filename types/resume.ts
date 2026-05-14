export type PersonalInfo = {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  website?: string;
  linkedin?: string;
  github?: string;
  photo?: string;
};

export type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  location?: string;
  startDate: string;
  endDate: string;
  current?: boolean;
  bullets: string[];
};

export type EducationItem = {
  id: string;
  institution: string;
  degree: string;
  location?: string;
  startDate: string;
  endDate: string;
  details?: string;
};

export type ProjectItem = {
  id: string;
  name: string;
  description: string;
  link?: string;
  bullets: string[];
  technologies: string[];
};

export type CertificationItem = {
  id: string;
  name: string;
  issuer: string;
  date: string;
};

export type CustomSection = {
  id: string;
  title: string;
  items: { id: string; title: string; description: string }[];
};

export type ResumeData = {
  personalInfo: PersonalInfo;
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: { id: string; category: string; items: string[] }[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  languages: { id: string; name: string; level: string }[];
  awards: { id: string; title: string; issuer?: string; date?: string }[];
  publications: { id: string; title: string; publisher?: string; date?: string; link?: string }[];
  customSections: CustomSection[];
  sectionOrder: string[];
};

export type ResumeRecord = {
  id: string;
  userId: string;
  title: string;
  templateId: string;
  themeId: string;
  data: ResumeData;
  atsScore?: number;
  isPublic: boolean;
  publicSlug?: string;
  passwordHash?: string;
  views: number;
  createdAt: string;
  updatedAt: string;
  versions: ResumeVersion[];
  jobMatches: JobMatch[];
};

export type ResumeVersion = {
  id: string;
  message: string;
  data: ResumeData;
  createdAt: string;
};

export type JobMatch = {
  id: string;
  jobTitle?: string;
  jobDescription: string;
  matchScore: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  suggestions: string[];
  createdAt: string;
};
