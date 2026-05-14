"use client";

import { CheckCircle2, Loader2, Save, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { SaveStatus as Status } from "@/hooks/use-autosave";

export function SaveStatus({ status, onSave }: { status: Status; onSave: () => void }) {
  const label = status === "saving" ? "Saving..." : status === "dirty" ? "Unsaved changes" : status === "error" ? "Save failed" : "Saved";
  const Icon = status === "saving" ? Loader2 : status === "error" ? TriangleAlert : CheckCircle2;
  return (
    <div className="flex items-center gap-2">
      <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-widest text-zinc-500"><Icon size={14} className={status === "saving" ? "animate-spin" : ""} /> {label}</span>
      <Button size="sm" variant="secondary" onClick={onSave}><Save size={14} /> Save</Button>
    </div>
  );
}
