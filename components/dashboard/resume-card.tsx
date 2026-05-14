"use client";

import Link from "next/link";
import { Copy, Edit3, Eye, Globe2 } from "lucide-react";
import type { ResumeRecord } from "@/types/resume";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { duplicateResume } from "@/lib/local-db";
import { formatDate } from "@/lib/utils";
import { DeleteResumeDialog } from "@/components/dashboard/delete-resume-dialog";
import { getTemplate } from "@/lib/templates/registry";
import { getTheme } from "@/lib/templates/themes";

export function ResumeCard({ resume, onChange }: { resume: ResumeRecord; onChange: () => void }) {
  const template = getTemplate(resume.templateId);
  const theme = getTheme(resume.themeId);
  const name = resume.data.personalInfo.fullName || "Your Name";
  const title = resume.data.personalInfo.title || resume.title;
  const summary =
    resume.data.summary ||
    "A focused professional summary will appear here as you build this CV.";
  const skills = resume.data.skills.flatMap((group) => group.items).slice(0, 4);
  const score = resume.atsScore;
  const scoreLabel = score ? `${score}%` : "New";

  return (
    <article className="group grid overflow-hidden border border-dashed border-border bg-background transition-colors duration-300 hover:bg-foreground/[0.025] md:grid-cols-[0.86fr_1.14fr]">
      <div className="border-b border-dashed border-border bg-muted/50 p-5 md:border-b-0 md:border-r">
        <div className="mx-auto max-w-[230px] bg-[#f9f9fa] p-5 text-black shadow-soft transition-transform duration-300 group-hover:-translate-y-1">
          <div className="border-b border-neutral-200 pb-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-lg font-semibold leading-tight text-black">{name}</p>
                <p
                  className="mt-1 text-[9px] font-bold uppercase tracking-widest"
                  style={{ color: theme.accent }}
                >
                  {title}
                </p>
              </div>
              <div className="border border-neutral-300 px-2 py-1 font-mono text-[8px] uppercase tracking-widest text-neutral-500">
                ATS
              </div>
            </div>
            <div className="mt-4 h-1 w-20" style={{ backgroundColor: theme.accent }} />
          </div>

          <div className="mt-4 space-y-4">
            <section>
              <h3
                className="mb-2 text-[8px] font-bold uppercase tracking-widest"
                style={{ color: theme.accent }}
              >
                Summary
              </h3>
              <p className="line-clamp-3 text-[10px] leading-4 text-neutral-700">{summary}</p>
            </section>

            <section>
              <h3
                className="mb-2 text-[8px] font-bold uppercase tracking-widest"
                style={{ color: theme.accent }}
              >
                Skills
              </h3>
              <div className="space-y-1.5">
                {(skills.length ? skills : ["ATS", "Writing", "Export"]).map((skill) => (
                  <div key={skill} className="h-1.5 bg-neutral-200" style={{ width: `${Math.max(48, Math.min(96, skill.length * 9))}%` }} />
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      <div className="flex min-h-[260px] flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="mb-3 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
              Updated {formatDate(resume.updatedAt)}
            </p>
            <h2 className="text-xl font-light uppercase leading-snug tracking-normal text-foreground">
              {resume.title}
            </h2>
            <p className="mt-3 text-sm font-light leading-6 text-muted-foreground">
              {template.description}
            </p>
          </div>

          <Badge variant={score && score >= 80 ? "success" : "default"} className="shrink-0">
            {scoreLabel} ATS
          </Badge>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <Link
            href={`/editor/${resume.id}`}
            className="inline-flex h-10 items-center justify-center gap-2 border border-primary bg-primary px-5 text-[10px] font-medium uppercase tracking-widest text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Edit3 size={12} /> Edit CV
          </Link>
          {resume.isPublic && resume.publicSlug && (
            <Link
              href={`/r/${resume.publicSlug}`}
              className="inline-flex h-10 items-center justify-center gap-2 border border-dashed border-border bg-transparent px-4 text-[10px] font-medium uppercase tracking-widest text-foreground transition-colors hover:border-foreground hover:bg-foreground/5"
            >
              <Eye size={12} /> Preview
            </Link>
          )}
          <Button
            size="sm"
            variant="secondary"
            onClick={() => { duplicateResume(resume.id); onChange(); }}
          >
            <Copy size={12} /> Duplicate
          </Button>
          <DeleteResumeDialog
            resumeId={resume.id}
            resumeTitle={resume.title}
            onDeleted={onChange}
          />
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 border-y border-dashed border-border py-4 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
          <div>
            <p className="text-muted-foreground/60">Template</p>
            <p className="mt-1 text-foreground/70">{template.name}</p>
          </div>
          <div>
            <p className="text-muted-foreground/60">Theme</p>
            <div className="mt-1 flex items-center gap-2 text-foreground/70">
              <span className="h-2.5 w-2.5 border border-border" style={{ backgroundColor: theme.accent }} />
              {theme.name}
            </div>
          </div>
          <div>
            <p className="text-muted-foreground/60">Views</p>
            <p className="mt-1 text-foreground/70">{resume.views}</p>
          </div>
          <div>
            <p className="text-muted-foreground/60">Status</p>
            <p className="mt-1 inline-flex items-center gap-1.5 text-foreground/70">
              {resume.isPublic && <Globe2 size={11} strokeWidth={1.4} />}
              {resume.isPublic ? "Public" : "Private"}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
