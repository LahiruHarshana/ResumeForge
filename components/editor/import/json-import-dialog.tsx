"use client";

import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { parseResumeJson } from "@/lib/export/json-export";
import { useResumeStore } from "@/stores/resume-store";

export function JsonImportDialog() {
  const updateField = useResumeStore((state) => state.updateField);

  async function onFile(file: File) {
    const text = await file.text();
    const data = parseResumeJson(text);
    if (confirm("Replace current resume data with this JSON import?")) {
      (Object.keys(data) as Array<keyof typeof data>).forEach((key) => updateField(key, data[key]));
    }
  }

  return (
    <label className="inline-flex h-9 cursor-pointer items-center gap-2 border border-dashed border-border bg-transparent px-3 text-[10px] font-medium uppercase tracking-widest text-zinc-400 transition-colors hover:border-foreground hover:text-foreground">
      <Upload size={14} /> Import JSON
      <input className="hidden" type="file" accept="application/json,.json" onChange={(event) => event.target.files?.[0] && void onFile(event.target.files[0])} />
    </label>
  );
}
