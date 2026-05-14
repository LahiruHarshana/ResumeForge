"use client";

import { Textarea } from "@/components/ui/input";
import { useResumeStore } from "@/stores/resume-store";

export function SummaryForm() {
  const summary = useResumeStore((state) => state.data.summary);
  const updateField = useResumeStore((state) => state.updateField);
  return (
    <section className="space-y-5 border-b border-dashed border-border pb-8">
      <div>
        <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-600">002</p>
        <h2 className="mt-1 text-xl font-light uppercase tracking-tight text-foreground">Summary</h2>
      </div>
      <Textarea
        value={summary}
        onChange={(event) => updateField("summary", event.target.value)}
        placeholder="Write 2-4 sentences about your target role, strengths, and impact."
        rows={5}
      />
    </section>
  );
}
