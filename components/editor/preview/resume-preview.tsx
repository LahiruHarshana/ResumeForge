"use client";

import { useResumeStore } from "@/stores/resume-store";
import { getTheme } from "@/lib/templates/themes";
import { ExecutiveClassic, MinimalATS, ModernProfessional, StudentGraduate, TechnicalDeveloper } from "@/components/templates/template-renderers";

export function ResumePreview() {
  const { data, templateId, themeId } = useResumeStore();
  const theme = getTheme(themeId);
  if (templateId === "minimal-ats") return <MinimalATS data={data} theme={theme} />;
  if (templateId === "technical-developer") return <TechnicalDeveloper data={data} theme={theme} />;
  if (templateId === "executive-classic") return <ExecutiveClassic data={data} theme={theme} />;
  if (templateId === "student-graduate") return <StudentGraduate data={data} theme={theme} />;
  return <ModernProfessional data={data} theme={theme} />;
}
