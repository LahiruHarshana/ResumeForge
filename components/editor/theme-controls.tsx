"use client";

import { themes } from "@/lib/templates/themes";
import { useResumeStore } from "@/stores/resume-store";

export function ThemeControls() {
  const themeId = useResumeStore((state) => state.themeId);
  const setTheme = useResumeStore((state) => state.setTheme);
  return (
    <div className="space-y-2">
      <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Theme</p>
      <div className="flex flex-wrap gap-2">
        {themes.map((theme) => (
          <button
            key={theme.id}
            title={theme.name}
            className={`h-8 w-8 border transition-all ${
              themeId === theme.id ? "border-white scale-110" : "border-border hover:border-zinc-400"
            }`}
            style={{ backgroundColor: theme.accent }}
            onClick={() => setTheme(theme.id)}
          />
        ))}
      </div>
    </div>
  );
}
