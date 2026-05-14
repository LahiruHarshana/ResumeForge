"use client";

import { useState } from "react";
import { Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { deleteResume } from "@/lib/local-db";

export function DeleteResumeDialog({
  resumeId,
  resumeTitle,
  onDeleted,
}: {
  resumeId: string;
  resumeTitle: string;
  onDeleted: () => void;
}) {
  const [open, setOpen] = useState(false);

  function handleDelete() {
    deleteResume(resumeId);
    setOpen(false);
    onDeleted();
  }

  return (
    <>
      <Button size="sm" variant="danger" onClick={() => setOpen(true)}>
        <Trash2 size={12} /> Delete
      </Button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-sm border border-dashed border-border bg-background p-8 shadow-2xl">
            <div className="flex items-center justify-between border-b border-dashed border-border pb-5 mb-7">
              <h2 className="text-base font-light uppercase tracking-tight text-foreground">Delete resume?</h2>
              <button onClick={() => setOpen(false)} className="text-zinc-600 hover:text-foreground transition-colors">
                <X size={16} />
              </button>
            </div>

            <p className="text-sm font-light text-zinc-400 leading-relaxed mb-8">
              <span className="text-foreground font-normal">{resumeTitle}</span> will be permanently deleted.
              This cannot be undone.
            </p>

            <div className="flex gap-3">
              <button
                onClick={handleDelete}
                className="inline-flex items-center justify-center gap-2 bg-transparent text-red-400 text-[10px] font-medium uppercase tracking-widest flex-1 py-4 border border-dashed border-red-900 hover:bg-red-950/50 hover:text-red-300 transition-colors"
              >
                Yes, delete
              </button>
              <button
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 bg-transparent text-zinc-400 text-[10px] font-medium uppercase tracking-widest px-6 py-4 border border-dashed border-border hover:border-foreground hover:text-foreground transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
