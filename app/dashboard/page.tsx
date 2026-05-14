"use client";

import { useEffect, useState } from "react";
import { FileCheck2, Globe2, Gauge } from "lucide-react";
import { listResumes } from "@/lib/local-db";
import type { ResumeRecord } from "@/types/resume";
import { ResumeCard } from "@/components/dashboard/resume-card";
import { CreateResumeDialog } from "@/components/dashboard/create-resume-dialog";

export default function DashboardPage() {
  const [records, setRecords] = useState<ResumeRecord[]>([]);

  function refresh() {
    setRecords(listResumes());
  }

  useEffect(refresh, []);

  const bestScore = records.reduce((score, resume) => Math.max(score, resume.atsScore ?? 0), 0);
  const publicCount = records.filter((resume) => resume.isPublic).length;

  const stats = [
    { label: "CVs", value: records.length.toString(), Icon: FileCheck2 },
    { label: "Best ATS", value: bestScore ? `${bestScore}%` : "New", Icon: Gauge },
    { label: "Public", value: publicCount.toString(), Icon: Globe2 },
  ];

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-10">
      <div className="mb-8 border-b border-dashed border-border pb-8">
        <div className="flex flex-col gap-6 2xl:flex-row 2xl:items-end 2xl:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
              Your workspace
            </p>
            <h1 className="text-4xl font-light uppercase tracking-normal text-foreground sm:text-5xl">
              CV Library
            </h1>
            <p className="mt-4 max-w-xl text-sm font-light leading-6 text-muted-foreground">
              Choose a CV, continue editing, or create a cleaner ATS-friendly version for a new job application.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end 2xl:justify-end">
            <div className="grid grid-cols-1 border border-dashed border-border sm:grid-cols-3">
              {stats.map(({ label, value, Icon }) => (
                <div key={label} className="min-w-[7.5rem] border-b border-dashed border-border p-4 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0">
                  <div className="mb-3 flex items-center justify-between text-muted-foreground">
                    <Icon size={14} strokeWidth={1.4} />
                    <span className="whitespace-nowrap font-mono text-[9px] uppercase tracking-widest">{label}</span>
                  </div>
                  <p className="text-2xl font-light leading-none text-foreground">{value}</p>
                </div>
              ))}
            </div>
            <CreateResumeDialog />
          </div>
        </div>
      </div>

      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
            Saved CVs
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            {records.length === 0 ? "No CVs yet" : `${records.length} CV${records.length === 1 ? "" : "s"} ready in this workspace`}
          </p>
        </div>
      </div>

      <div className="grid gap-5 2xl:grid-cols-2">
        {records.map((resume) => (
          <ResumeCard key={resume.id} resume={resume} onChange={refresh} />
        ))}
      </div>

      {records.length === 0 && (
        <div className="mt-8 grid overflow-hidden border border-dashed border-border md:grid-cols-[0.9fr_1.1fr]">
          <div className="border-b border-dashed border-border p-8 md:border-b-0 md:border-r">
            <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Empty workspace</p>
            <h2 className="mt-4 text-3xl font-light uppercase tracking-normal text-foreground">Create your first CV</h2>
            <p className="mt-4 max-w-md text-sm font-light leading-6 text-muted-foreground">
              Start with a clean ATS template and build a polished CV that is easy to edit, score, and export.
            </p>
            <div className="mt-8">
              <CreateResumeDialog />
            </div>
          </div>
          <div className="bg-muted/50 p-8">
            <div className="mx-auto max-w-xs bg-[#f9f9fa] p-6 text-black shadow-soft">
              <div className="border-b border-neutral-200 pb-4">
                <div className="h-5 w-36 bg-neutral-950" />
                <div className="mt-3 h-2 w-24 bg-emerald-700" />
                <div className="mt-4 h-2 w-full bg-neutral-200" />
              </div>
              <div className="mt-5 space-y-5">
                {[0, 1, 2].map((item) => (
                  <div key={item}>
                    <div className="mb-3 h-2 w-20 bg-emerald-700" />
                    <div className="space-y-2">
                      <div className="h-2 w-full bg-neutral-200" />
                      <div className="h-2 w-10/12 bg-neutral-200" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
