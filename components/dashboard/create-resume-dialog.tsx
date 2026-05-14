"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createResume } from "@/lib/local-db";
import { templates } from "@/lib/templates/registry";

export function CreateResumeDialog() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("Software Engineer Resume");
  const [templateId, setTemplateId] = useState("modern-professional");

  function handleCreate() {
    if (!title.trim()) return;
    const record = createResume(title.trim(), templateId);
    setOpen(false);
    router.push(`/editor/${record.id}`);
  }

  if (!open) {
    return (
      <Button onClick={() => setOpen(true)}>
        <Plus size={12} /> New CV
      </Button>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-md border border-dashed border-border bg-background p-8 shadow-2xl">
        <div className="flex items-center justify-between border-b border-dashed border-border pb-5 mb-7">
          <h2 className="text-base font-light uppercase tracking-normal text-foreground">Create new CV</h2>
          <button
            onClick={() => setOpen(false)}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        <div className="space-y-7">
          <div>
            <label className="block text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-3">
              CV title
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Software Engineer Resume"
              onKeyDown={(e) => e.key === "Enter" && handleCreate()}
              autoFocus
              className="w-full bg-transparent border-0 border-b border-border py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-foreground transition-colors"
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-3">
              Starting template
            </label>
            <select
              value={templateId}
              onChange={(e) => setTemplateId(e.target.value)}
              className="w-full bg-background border-0 border-b border-border py-3 text-sm text-foreground outline-none focus:border-foreground transition-colors cursor-pointer appearance-none"
            >
              {templates.map((t) => (
                <option key={t.id} value={t.id} className="bg-background text-foreground">
                  {t.name} | ATS {t.atsRating}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={handleCreate}
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground text-[10px] font-medium uppercase tracking-widest flex-1 py-4 hover:bg-primary/90 transition-colors"
            >
              <Plus size={12} /> Create
            </button>
            <button
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 bg-transparent text-muted-foreground text-[10px] font-medium uppercase tracking-widest px-6 py-4 border border-dashed border-border hover:border-foreground hover:text-foreground transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
