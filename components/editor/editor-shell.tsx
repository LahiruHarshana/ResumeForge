"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { ResumeRecord } from "@/types/resume";
import { getResume } from "@/lib/local-db";
import { useResumeStore } from "@/stores/resume-store";
import { useAutoSave } from "@/hooks/use-autosave";
import { useATSScore } from "@/hooks/use-ats-score";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PersonalInfoForm } from "@/components/editor/sections/personal-info-form";
import { SummaryForm } from "@/components/editor/sections/summary-form";
import { RepeatableSection } from "@/components/editor/sections/repeatable-section";
import { ResumePreview } from "@/components/editor/preview/resume-preview";
import { TemplateSwitcher } from "@/components/editor/template-switcher";
import { ThemeControls } from "@/components/editor/theme-controls";
import { SaveStatus } from "@/components/editor/save-status";
import { ATSScorePanel } from "@/components/editor/ats-panel/ats-score-panel";
import { AIPanel } from "@/components/editor/ai-assistant/ai-panel";
import { JobMatcherPanel } from "@/components/editor/job-matcher/job-matcher-panel";
import { ExportMenu } from "@/components/editor/export/export-menu";
import { JsonImportDialog } from "@/components/editor/import/json-import-dialog";
import { ResumeImportDialog } from "@/components/editor/import/resume-import-dialog";
import { VersionHistoryPanel } from "@/components/editor/version-history-panel";
import { PublicSettingsDialog } from "@/components/editor/share/public-settings-dialog";
import { QRCodeCard } from "@/components/editor/share/qr-code-card";
import { SectionReorder } from "@/components/editor/section-reorder";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function EditorShell({ resumeId }: { resumeId: string }) {
  const [resume, setResume] = useState<ResumeRecord | null>(null);
  const [tab, setTab] = useState<"edit" | "preview">("edit");
  const hydrate = useResumeStore((state) => state.hydrate);
  const data = useResumeStore((state) => state.data);
  const templateId = useResumeStore((state) => state.templateId);
  const ats = useATSScore(data, "", templateId);
  const { status, save } = useAutoSave(resumeId);

  function refresh() {
    const record = getResume(resumeId);
    if (!record) return setResume(null);
    setResume(record);
    hydrate(record.data, record.templateId, record.themeId);
  }

  useEffect(refresh, [resumeId]);
  if (!resume) {
    return (
      <div className="min-h-screen bg-background p-8 text-sm font-light text-muted-foreground">
        Loading editor...
      </div>
    );
  }

  const publicUrl = resume.isPublic && resume.publicSlug && typeof window !== "undefined" ? `${window.location.origin}/r/${resume.publicSlug}` : undefined;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-dashed border-border bg-background/80 px-4 py-4 backdrop-blur-md no-print">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/dashboard"
              className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
            >
              Dashboard
            </Link>
            <h1 className="mt-1 text-base font-light uppercase tracking-tight text-foreground">
              {resume.title}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ThemeToggle />
            <ExportMenu />
            <JsonImportDialog />
            <SaveStatus status={status} onSave={() => void save("Manual save")} />
          </div>
        </div>
      </header>
      <div className="mx-auto grid max-w-[1500px] gap-5 px-4 py-5 lg:grid-cols-[420px_1fr_340px]">
        <aside className="space-y-4 no-print">
          <div className="flex gap-2 lg:hidden">
            <Button variant={tab === "edit" ? "primary" : "secondary"} onClick={() => setTab("edit")}>Edit</Button>
            <Button variant={tab === "preview" ? "primary" : "secondary"} onClick={() => setTab("preview")}>Preview</Button>
          </div>
          <div className={tab === "preview" ? "hidden lg:block" : "space-y-4"}>
            <Card>
              <CardContent className="space-y-6">
                <TemplateSwitcher />
                <ThemeControls />
              </CardContent>
            </Card>
            <Card>
              <CardContent className="space-y-6">
                <PersonalInfoForm />
                <SummaryForm />
                <RepeatableSection section="experience" />
                <RepeatableSection section="projects" />
                <RepeatableSection section="skills" />
                <RepeatableSection section="education" />
                <RepeatableSection section="certifications" />
                <RepeatableSection section="languages" />
                <RepeatableSection section="awards" />
                <RepeatableSection section="publications" />
                <RepeatableSection section="customSections" />
              </CardContent>
            </Card>
          </div>
        </aside>
        <main className={tab === "edit" ? "hidden lg:block" : ""}>
          <div className="sticky top-24 mx-auto max-h-[calc(100vh-7rem)] overflow-auto border border-dashed border-border bg-muted/50 p-4 no-scrollbar">
            <ResumePreview />
          </div>
        </main>
        <aside className="space-y-4 no-print">
          <ATSScorePanel result={ats} />
          <AIPanel />
          <JobMatcherPanel resumeId={resume.id} />
          <SectionReorder />
          <PublicSettingsDialog resume={resume} onChange={refresh} />
          <QRCodeCard url={publicUrl} />
          <ResumeImportDialog />
          <VersionHistoryPanel resume={resume} />
        </aside>
      </div>
    </div>
  );
}
