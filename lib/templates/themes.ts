import type { ResumeTheme } from "@/types/template";

export const themes: ResumeTheme[] = [
  { id: "teal", name: "Teal", accent: "#0f766e", fontFamily: "Arial", spacing: "balanced", fontSize: "base" },
  { id: "ink", name: "Ink", accent: "#1f2937", fontFamily: "Georgia", spacing: "compact", fontSize: "base" },
  { id: "rose", name: "Rose", accent: "#be123c", fontFamily: "Arial", spacing: "balanced", fontSize: "base" },
  { id: "gold", name: "Gold", accent: "#b45309", fontFamily: "Georgia", spacing: "open", fontSize: "base" },
  { id: "green", name: "Green", accent: "#15803d", fontFamily: "Arial", spacing: "balanced", fontSize: "small" }
];

export function getTheme(id: string) {
  return themes.find((theme) => theme.id === id) ?? themes[0];
}
