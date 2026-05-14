"use client";

import { Input } from "@/components/ui/input";
import { useResumeStore } from "@/stores/resume-store";

const fields = ["fullName", "title", "email", "phone", "location", "website", "linkedin", "github"] as const;

export function PersonalInfoForm() {
  const personalInfo = useResumeStore((state) => state.data.personalInfo);
  const setPersonalInfo = useResumeStore((state) => state.setPersonalInfo);
  return (
    <section className="space-y-5 border-b border-dashed border-border pb-8">
      <div>
        <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-600">001</p>
        <h2 className="mt-1 text-xl font-light uppercase tracking-tight text-foreground">Personal info</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {fields.map((field) => (
          <Input
            key={field}
            aria-label={field}
            placeholder={field.replace(/([A-Z])/g, " $1")}
            value={personalInfo[field] ?? ""}
            onChange={(event) => setPersonalInfo(field, event.target.value)}
          />
        ))}
      </div>
    </section>
  );
}
