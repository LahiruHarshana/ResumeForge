"use client";

import { FileJson, FileText, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createResumeJson } from "@/lib/export/json-export";
import { resumeToPlainText } from "@/lib/export/plain-text";
import { generateDocxBlob } from "@/lib/export/docx-generator";
import { useResumeStore } from "@/stores/resume-store";
import { PDFDownloadButton } from "@/components/editor/export/pdf-download-button";

function triggerDownload(name: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = name;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function ExportMenu() {
  const data = useResumeStore((state) => state.data);
  const fileBase = `${(data.personalInfo.fullName || "Resume").replace(/\s+/g, "_")}_Resume`;
  return (
    <div className="flex flex-wrap gap-2">
      <PDFDownloadButton />
      <Button size="sm" variant="secondary" title="Print-friendly PDF" onClick={() => window.print()}>
        <Printer size={14} />
      </Button>
      <Button
        size="sm"
        variant="secondary"
        onClick={() => triggerDownload(`${fileBase}.json`, new Blob([createResumeJson(data)], { type: "application/json" }))}
      >
        <FileJson size={14} /> JSON
      </Button>
      <Button
        size="sm"
        variant="secondary"
        onClick={() => triggerDownload(`${fileBase}.txt`, new Blob([resumeToPlainText(data)], { type: "text/plain" }))}
      >
        <FileText size={14} /> Text
      </Button>
      <Button
        size="sm"
        variant="secondary"
        onClick={async () => triggerDownload(`${fileBase}.docx`, await generateDocxBlob(data))}
      >
        DOCX
      </Button>
    </div>
  );
}
