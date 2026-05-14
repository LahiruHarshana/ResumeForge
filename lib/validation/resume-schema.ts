import { z } from "zod";

export const personalInfoSchema = z.object({
  fullName: z.string().min(1, "Name is required"),
  title: z.string().default(""),
  email: z.string().email("Use a valid email"),
  phone: z.string().min(7, "Add a reachable phone number"),
  location: z.string().default(""),
  website: z.string().optional(),
  linkedin: z.string().optional(),
  github: z.string().optional(),
  photo: z.string().optional()
});

export const resumeSchema = z.object({
  personalInfo: personalInfoSchema,
  summary: z.string().default(""),
  experience: z.array(z.any()),
  education: z.array(z.any()),
  skills: z.array(z.any()),
  projects: z.array(z.any()),
  certifications: z.array(z.any()),
  languages: z.array(z.any()),
  awards: z.array(z.any()),
  publications: z.array(z.any()),
  customSections: z.array(z.any()),
  sectionOrder: z.array(z.string())
});
