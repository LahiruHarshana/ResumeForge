"use client";

import { templates } from "@/lib/templates/registry";
import { useResumeStore } from "@/stores/resume-store";

export function TemplateSwitcher() {
  const templateId = useResumeStore((state) => state.templateId);
  const setTemplate = useResumeStore((state) => state.setTemplate);
  return (
    <label className="grid gap-3 text-[10px] font-mono uppercase tracking-widest text-zinc-500">
      Template
      <select
        className="h-11 border-0 border-b border-border bg-transparent px-0 text-sm font-sans font-light normal-case tracking-normal text-foreground outline-none transition-colors focus:border-foreground"
        value={templateId}
        onChange={(event) => setTemplate(event.target.value)}
      >
        {templates.map((template) => <option key={template.id} value={template.id}>{template.name} ({template.atsRating})</option>)}
      </select>
    </label>
  );
}
