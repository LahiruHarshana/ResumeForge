"use client";

import { useState } from "react";
import { Download, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useResumeStore } from "@/stores/resume-store";
import type { ResumeData } from "@/types/resume";

function getWarnings(data: ResumeData) {
  const warnings: string[] = [];
  if (!data.personalInfo.fullName) warnings.push("Name is missing.");
  if (!data.personalInfo.email) warnings.push("Email is missing.");
  if (data.experience.length === 0 && data.projects.length === 0) warnings.push("No experience or projects added.");
  return warnings;
}

export function PDFDownloadButton() {
  const { data } = useResumeStore();
  const [showCheck, setShowCheck] = useState(false);
  const warnings = getWarnings(data);

  function downloadPdf() {
    setShowCheck(false);
    window.setTimeout(() => window.print(), 0);
  }

  function handleClickExport() {
    if (warnings.length > 0) {
      setShowCheck(true);
      return;
    }
    downloadPdf();
  }

  return (
    <>
      <Button size="sm" onClick={handleClickExport}>
        <Download size={14} /> PDF
      </Button>
      {showCheck && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/70 p-4 backdrop-blur-sm">
          <Card className="w-full max-w-sm shadow-2xl">
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 shrink-0 text-zinc-400" size={20} />
                <div>
                  <h2 className="font-light uppercase tracking-tight text-foreground">Before you export</h2>
                  <p className="mt-1 text-sm font-light text-zinc-500">Your resume may be missing key information:</p>
                  <ul className="mt-2 space-y-1">
                    {warnings.map((w) => (
                      <li key={w} className="text-sm font-light text-zinc-400">- {w}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="flex gap-2">
                <Button className="flex-1" onClick={downloadPdf}>
                  Download anyway
                </Button>
                <Button variant="secondary" onClick={() => setShowCheck(false)}>Cancel</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}
