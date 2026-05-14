import type { ResumeData } from "@/types/resume";

export type ResumeTheme = {
  id: string;
  name: string;
  accent: string;
  fontFamily: string;
  spacing: "compact" | "balanced" | "open";
  fontSize: "small" | "base" | "large";
};

export type TemplateComponent = (props: { data: ResumeData; theme: ResumeTheme }) => React.ReactNode;

export type ResumeTemplate = {
  id: string;
  name: string;
  category: "ats" | "modern" | "technical" | "executive" | "student";
  atsRating: number;
  description: string;
};
