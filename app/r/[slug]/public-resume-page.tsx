"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { ResumeRecord } from "@/types/resume";
import { getPublicResume, trackView } from "@/lib/local-db";
import { getTheme } from "@/lib/templates/themes";
import {
  ExecutiveClassic,
  MinimalATS,
  ModernProfessional,
  StudentGraduate,
  TechnicalDeveloper,
} from "@/components/templates/template-renderers";
import { Button } from "@/components/ui/button";
import { PasswordForm } from "./password-form";

function ResumeTemplate({ resume }: { resume: ResumeRecord }) {
  const theme = getTheme(resume.themeId);
  if (resume.templateId === "minimal-ats") return <MinimalATS data={resume.data} theme={theme} />;
  if (resume.templateId === "technical-developer") return <TechnicalDeveloper data={resume.data} theme={theme} />;
  if (resume.templateId === "executive-classic") return <ExecutiveClassic data={resume.data} theme={theme} />;
  if (resume.templateId === "student-graduate") return <StudentGraduate data={resume.data} theme={theme} />;
  return <ModernProfessional data={resume.data} theme={theme} />;
}

export function PublicResumePage({ slug }: { slug: string }) {
  const [resume, setResume] = useState<ResumeRecord | null | undefined>(undefined);
  const [unlocked, setUnlocked] = useState(false);
  const [wrongPassword, setWrongPassword] = useState(false);

  useEffect(() => {
    const record = getPublicResume(slug);
    setResume(record);
    if (record && !record.passwordHash) {
      trackView(record.id);
    }
  }, [slug]);

  if (resume === undefined) return <main className="min-h-screen bg-background p-8 text-sm font-light text-muted-foreground">Loading...</main>;
  if (!resume) {
    return (
      <main className="grid min-h-screen place-items-center bg-background px-5 text-center text-foreground">
        <div>
          <p className="mb-3 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Public resume</p>
          <h1 className="text-3xl font-light uppercase tracking-tight">Resume not found</h1>
          <p className="mt-3 text-sm font-light text-muted-foreground">This resume is unpublished or does not exist.</p>
          <Link className="mt-6 inline-block border border-dashed border-border px-5 py-3 text-[10px] font-medium uppercase tracking-widest text-muted-foreground transition-colors hover:border-foreground hover:text-foreground" href="/">Back to ResumeForge</Link>
        </div>
      </main>
    );
  }

  const isProtected = Boolean(resume.passwordHash);

  if (isProtected && !unlocked) {
    return (
      <>
        <PasswordForm
          onSubmit={(password) => {
            if (password === resume.passwordHash) {
              setUnlocked(true);
              setWrongPassword(false);
              trackView(resume.id);
            } else {
              setWrongPassword(true);
            }
          }}
        />
        {wrongPassword && (
          <p className="fixed bottom-6 left-1/2 -translate-x-1/2 border border-dashed border-red-900 bg-background px-4 py-2 text-sm text-red-400 shadow">
            Incorrect password. Try again.
          </p>
        )}
      </>
    );
  }

  return (
    <main className="min-h-screen bg-background px-4 py-8 text-foreground">
      <div className="mx-auto mb-4 flex max-w-[820px] items-center justify-between no-print">
        <Link href="/" className="text-base font-light uppercase tracking-tight text-foreground">ResumeForge</Link>
        <Button onClick={() => window.print()} size="sm">Download PDF</Button>
      </div>
      <div className="mx-auto max-w-[820px]">
        <ResumeTemplate resume={resume} />
      </div>
      <footer className="mx-auto mt-5 max-w-[820px] text-center text-sm font-light text-muted-foreground no-print">
        Made with <Link className="text-foreground" href="/">ResumeForge</Link> - Build yours free
      </footer>
    </main>
  );
}
