"use client";

import { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import type { ResumeData } from "@/types/resume";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { useResumeStore } from "@/stores/resume-store";
import { SECTION_LABELS } from "@/lib/constants";
import { AISuggestionCard } from "@/components/editor/ai-assistant/ai-suggestion-card";

export type SectionKey =
  | "experience"
  | "education"
  | "projects"
  | "skills"
  | "certifications"
  | "languages"
  | "awards"
  | "publications"
  | "customSections";

export function RepeatableSection({ section }: { section: SectionKey }) {
  const data = useResumeStore((state) => state.data[section]);
  const addItem = useResumeStore((state) => state.addItem);
  const updateItem = useResumeStore((state) => state.updateItem);
  const removeItem = useResumeStore((state) => state.removeItem);
  const label = SECTION_LABELS[section] ?? section;
  const index = [
    "experience",
    "projects",
    "skills",
    "education",
    "certifications",
    "languages",
    "awards",
    "publications",
    "customSections",
  ].indexOf(section) + 3;

  return (
    <section className="space-y-5 border-b border-dashed border-border pb-8">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-600">
            {String(index).padStart(3, "0")}
          </p>
          <h2 className="mt-1 text-xl font-light uppercase tracking-tight text-foreground">{label}</h2>
        </div>
        <Button size="sm" variant="secondary" onClick={() => addItem(section)}>
          Add
        </Button>
      </div>
      <div className="space-y-3">
        {(data as Array<Record<string, unknown> & { id: string }>).map((item) => (
          <div key={item.id} className="border border-dashed border-border bg-background p-4 transition-colors hover:bg-foreground/[0.02]">
            {section === "experience" && (
              <ExperienceFields
                item={item as ResumeData["experience"][number]}
                update={(patch) => updateItem(section, item.id, patch)}
              />
            )}
            {section === "education" && (
              <EducationFields
                item={item as ResumeData["education"][number]}
                update={(patch) => updateItem(section, item.id, patch)}
              />
            )}
            {section === "projects" && (
              <ProjectFields
                item={item as ResumeData["projects"][number]}
                update={(patch) => updateItem(section, item.id, patch)}
              />
            )}
            {section === "skills" && (
              <SkillFields
                item={item as ResumeData["skills"][number]}
                update={(patch) => updateItem(section, item.id, patch)}
              />
            )}
            {section === "certifications" && (
              <CertificationFields
                item={item as ResumeData["certifications"][number]}
                update={(patch) => updateItem(section, item.id, patch)}
              />
            )}
            {section === "languages" && (
              <LanguageFields
                item={item as ResumeData["languages"][number]}
                update={(patch) => updateItem(section, item.id, patch)}
              />
            )}
            {section === "awards" && (
              <AwardFields
                item={item as ResumeData["awards"][number]}
                update={(patch) => updateItem(section, item.id, patch)}
              />
            )}
            {section === "publications" && (
              <PublicationFields
                item={item as ResumeData["publications"][number]}
                update={(patch) => updateItem(section, item.id, patch)}
              />
            )}
            {section === "customSections" && (
              <CustomSectionFields
                item={item as ResumeData["customSections"][number]}
                update={(patch) => updateItem(section, item.id, patch)}
              />
            )}
            <Button
              className="mt-3"
              size="sm"
              variant="danger"
              onClick={() => removeItem(section, item.id)}
            >
              Remove
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
}

function ExperienceFields({
  item,
  update,
}: {
  item: ResumeData["experience"][number];
  update: (patch: Partial<typeof item>) => void;
}) {
  const [improving, setImproving] = useState(false);
  const [suggestion, setSuggestion] = useState<string | null>(null);

  async function improveBullets() {
    const bulletsText = item.bullets.filter(Boolean).join("\n");
    if (!bulletsText) return;
    setImproving(true);
    setSuggestion(null);
    try {
      const res = await fetch("/api/ai/improve", {
        method: "POST",
        body: JSON.stringify({ bullet: bulletsText, jobTitle: item.role }),
        headers: { "Content-Type": "application/json" },
      });
      const json = await res.json();
      setSuggestion(json.suggestion ?? null);
    } catch {
      // silent
    } finally {
      setImproving(false);
    }
  }

  return (
    <div className="grid gap-2">
      <div className="grid gap-2 md:grid-cols-2">
        <Input placeholder="Role / Title" value={item.role} onChange={(e) => update({ role: e.target.value })} />
        <Input placeholder="Company" value={item.company} onChange={(e) => update({ company: e.target.value })} />
      </div>
      <Input placeholder="Location (optional)" value={item.location ?? ""} onChange={(e) => update({ location: e.target.value })} />
      <div className="grid gap-2 md:grid-cols-2">
        <Input placeholder="Start date" value={item.startDate} onChange={(e) => update({ startDate: e.target.value })} />
        <Input placeholder="End date / Present" value={item.endDate} onChange={(e) => update({ endDate: e.target.value })} />
      </div>
      <Textarea
        placeholder="Bullet points, one per line. Start each with an action verb."
        value={item.bullets.join("\n")}
        onChange={(e) => update({ bullets: e.target.value.split("\n") })}
        rows={4}
      />
      <Button size="sm" variant="secondary" onClick={improveBullets} disabled={improving || item.bullets.filter(Boolean).length === 0}>
        {improving ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} />}
        Improve with AI
      </Button>
      {suggestion && !improving && (
        <AISuggestionCard
          label="Improved bullets"
          suggestion={suggestion}
          onAccept={(text) => {
            update({ bullets: text.split("\n") });
            setSuggestion(null);
          }}
          onDismiss={() => setSuggestion(null)}
        />
      )}
    </div>
  );
}

function EducationFields({
  item,
  update,
}: {
  item: ResumeData["education"][number];
  update: (patch: Partial<typeof item>) => void;
}) {
  return (
    <div className="grid gap-2">
      <Input placeholder="Degree / Qualification" value={item.degree} onChange={(e) => update({ degree: e.target.value })} />
      <Input placeholder="Institution" value={item.institution} onChange={(e) => update({ institution: e.target.value })} />
      <Input placeholder="Location (optional)" value={item.location ?? ""} onChange={(e) => update({ location: e.target.value })} />
      <div className="grid gap-2 md:grid-cols-2">
        <Input placeholder="Start date" value={item.startDate} onChange={(e) => update({ startDate: e.target.value })} />
        <Input placeholder="End date" value={item.endDate} onChange={(e) => update({ endDate: e.target.value })} />
      </div>
      <Textarea
        placeholder="Relevant coursework, GPA, honors (optional)"
        value={item.details ?? ""}
        onChange={(e) => update({ details: e.target.value })}
        rows={2}
      />
    </div>
  );
}

function ProjectFields({
  item,
  update,
}: {
  item: ResumeData["projects"][number];
  update: (patch: Partial<typeof item>) => void;
}) {
  return (
    <div className="grid gap-2">
      <Input placeholder="Project name" value={item.name} onChange={(e) => update({ name: e.target.value })} />
      <Input placeholder="URL / GitHub link (optional)" value={item.link ?? ""} onChange={(e) => update({ link: e.target.value })} />
      <Textarea
        placeholder="Brief description"
        value={item.description}
        onChange={(e) => update({ description: e.target.value })}
        rows={2}
      />
      <Input
        placeholder="Technologies used, comma separated"
        value={item.technologies.join(", ")}
        onChange={(e) => update({ technologies: e.target.value.split(",").map((x) => x.trim()).filter(Boolean) })}
      />
      <Textarea
        placeholder="Bullet points, one per line"
        value={item.bullets.join("\n")}
        onChange={(e) => update({ bullets: e.target.value.split("\n") })}
        rows={3}
      />
    </div>
  );
}

function SkillFields({
  item,
  update,
}: {
  item: ResumeData["skills"][number];
  update: (patch: Partial<typeof item>) => void;
}) {
  return (
    <div className="grid gap-2">
      <Input placeholder="Category (e.g. Frontend, Languages, Tools)" value={item.category} onChange={(e) => update({ category: e.target.value })} />
      <Input
        placeholder="Skills, comma separated"
        value={item.items.join(", ")}
        onChange={(e) => update({ items: e.target.value.split(",").map((x) => x.trim()).filter(Boolean) })}
      />
    </div>
  );
}

function CertificationFields({
  item,
  update,
}: {
  item: ResumeData["certifications"][number];
  update: (patch: Partial<typeof item>) => void;
}) {
  return (
    <div className="grid gap-2">
      <Input placeholder="Certification name" value={item.name} onChange={(e) => update({ name: e.target.value })} />
      <div className="grid gap-2 md:grid-cols-2">
        <Input placeholder="Issuing organization" value={item.issuer} onChange={(e) => update({ issuer: e.target.value })} />
        <Input placeholder="Date (e.g. 2024)" value={item.date} onChange={(e) => update({ date: e.target.value })} />
      </div>
    </div>
  );
}

function LanguageFields({
  item,
  update,
}: {
  item: ResumeData["languages"][number];
  update: (patch: Partial<typeof item>) => void;
}) {
  return (
    <div className="grid gap-2 md:grid-cols-2">
      <Input placeholder="Language" value={item.name} onChange={(e) => update({ name: e.target.value })} />
      <Input placeholder="Proficiency (e.g. Fluent, Intermediate)" value={item.level} onChange={(e) => update({ level: e.target.value })} />
    </div>
  );
}

function AwardFields({
  item,
  update,
}: {
  item: ResumeData["awards"][number];
  update: (patch: Partial<typeof item>) => void;
}) {
  return (
    <div className="grid gap-2">
      <Input placeholder="Award / Achievement title" value={item.title} onChange={(e) => update({ title: e.target.value })} />
      <div className="grid gap-2 md:grid-cols-2">
        <Input placeholder="Issuer (optional)" value={item.issuer ?? ""} onChange={(e) => update({ issuer: e.target.value })} />
        <Input placeholder="Date (optional)" value={item.date ?? ""} onChange={(e) => update({ date: e.target.value })} />
      </div>
    </div>
  );
}

function PublicationFields({
  item,
  update,
}: {
  item: ResumeData["publications"][number];
  update: (patch: Partial<typeof item>) => void;
}) {
  return (
    <div className="grid gap-2">
      <Input placeholder="Publication / Article title" value={item.title} onChange={(e) => update({ title: e.target.value })} />
      <div className="grid gap-2 md:grid-cols-2">
        <Input placeholder="Publisher / Journal (optional)" value={item.publisher ?? ""} onChange={(e) => update({ publisher: e.target.value })} />
        <Input placeholder="Date (optional)" value={item.date ?? ""} onChange={(e) => update({ date: e.target.value })} />
      </div>
      <Input placeholder="URL / DOI (optional)" value={item.link ?? ""} onChange={(e) => update({ link: e.target.value })} />
    </div>
  );
}

function CustomSectionFields({
  item,
  update,
}: {
  item: ResumeData["customSections"][number];
  update: (patch: Partial<typeof item>) => void;
}) {
  return (
    <div className="grid gap-2">
      <Input placeholder="Section title" value={item.title} onChange={(e) => update({ title: e.target.value })} />
      {item.items.map((entry, i) => (
        <div key={entry.id} className="border border-dashed border-border p-3">
          <Input
            placeholder="Item title"
            value={entry.title}
            className="mb-1"
            onChange={(e) => {
              const next = item.items.map((x, j) => (j === i ? { ...x, title: e.target.value } : x));
              update({ items: next });
            }}
          />
          <Input
            placeholder="Description"
            value={entry.description}
            onChange={(e) => {
              const next = item.items.map((x, j) => (j === i ? { ...x, description: e.target.value } : x));
              update({ items: next });
            }}
          />
        </div>
      ))}
    </div>
  );
}
