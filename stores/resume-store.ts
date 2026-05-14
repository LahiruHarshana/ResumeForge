"use client";

import { create } from "zustand";
import type { ResumeData } from "@/types/resume";
import { createDefaultResumeData, normalizeResumeData } from "@/lib/defaults/resume-data";
import { uid } from "@/lib/utils";

type ResumeStore = {
  data: ResumeData;
  templateId: string;
  themeId: string;
  isDirty: boolean;
  lastSaved: Date | null;
  hydrate: (data: ResumeData, templateId: string, themeId: string) => void;
  updateField: <K extends keyof ResumeData>(key: K, value: ResumeData[K]) => void;
  setPersonalInfo: (key: keyof ResumeData["personalInfo"], value: string) => void;
  setTemplate: (id: string) => void;
  setTheme: (id: string) => void;
  addItem: (section: "experience" | "education" | "projects" | "skills" | "certifications" | "languages" | "awards" | "publications" | "customSections") => void;
  updateItem: <K extends keyof ResumeData>(section: K, id: string, patch: Record<string, unknown>) => void;
  removeItem: <K extends keyof ResumeData>(section: K, id: string) => void;
  reorderSections: (sections: string[]) => void;
  markSaved: () => void;
  reset: () => void;
};

function newItem(section: string) {
  switch (section) {
    case "experience":
      return { id: uid("exp"), company: "", role: "", location: "", startDate: "", endDate: "", bullets: [""] };
    case "education":
      return { id: uid("edu"), institution: "", degree: "", location: "", startDate: "", endDate: "", details: "" };
    case "projects":
      return { id: uid("proj"), name: "", description: "", link: "", bullets: [""], technologies: [] };
    case "skills":
      return { id: uid("skill"), category: "", items: [] };
    case "certifications":
      return { id: uid("cert"), name: "", issuer: "", date: "" };
    case "languages":
      return { id: uid("lang"), name: "", level: "" };
    case "awards":
      return { id: uid("award"), title: "", issuer: "", date: "" };
    case "publications":
      return { id: uid("pub"), title: "", publisher: "", date: "", link: "" };
    default:
      return { id: uid("custom"), title: "Custom Section", items: [] };
  }
}

export const useResumeStore = create<ResumeStore>((set) => ({
  data: createDefaultResumeData(),
  templateId: "modern-professional",
  themeId: "teal",
  isDirty: false,
  lastSaved: null,
  hydrate: (data, templateId, themeId) => set({ data: normalizeResumeData(data), templateId, themeId, isDirty: false, lastSaved: new Date() }),
  updateField: (key, value) => set((state) => ({ data: { ...state.data, [key]: value }, isDirty: true })),
  setPersonalInfo: (key, value) =>
    set((state) => ({ data: { ...state.data, personalInfo: { ...state.data.personalInfo, [key]: value } }, isDirty: true })),
  setTemplate: (templateId) => set({ templateId, isDirty: true }),
  setTheme: (themeId) => set({ themeId, isDirty: true }),
  addItem: (section) =>
    set((state) => ({
      data: { ...state.data, [section]: [...(state.data[section] as unknown[]), newItem(section)] },
      isDirty: true
    })),
  updateItem: (section, id, patch) =>
    set((state) => ({
      data: {
        ...state.data,
        [section]: (state.data[section] as Array<{ id: string }>).map((item) => (item.id === id ? { ...item, ...patch } : item))
      },
      isDirty: true
    })),
  removeItem: (section, id) =>
    set((state) => ({
      data: { ...state.data, [section]: (state.data[section] as Array<{ id: string }>).filter((item) => item.id !== id) },
      isDirty: true
    })),
  reorderSections: (sections) => set((state) => ({ data: { ...state.data, sectionOrder: sections }, isDirty: true })),
  markSaved: () => set({ isDirty: false, lastSaved: new Date() }),
  reset: () => set({ data: createDefaultResumeData(), isDirty: false })
}));
