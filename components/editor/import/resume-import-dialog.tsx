"use client";

import { useState } from "react";
import { Loader2, UploadCloud } from "lucide-react";
import { useDropzone } from "react-dropzone";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { parseDocxResume } from "@/lib/parsers/docx-parser";
import { parsePdfResume } from "@/lib/parsers/pdf-parser";
import { useResumeStore } from "@/stores/resume-store";
import type { ResumeData } from "@/types/resume";
import { MAX_FILE_SIZE_BYTES, SUPPORTED_IMPORT_TYPES } from "@/lib/constants";

export function ResumeImportDialog() {
  const [draft, setDraft] = useState<ResumeData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const updateField = useResumeStore((state) => state.updateField);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    maxFiles: 1,
    maxSize: MAX_FILE_SIZE_BYTES,
    accept: SUPPORTED_IMPORT_TYPES,
    onDropRejected: () => setError("File too large or unsupported type. Use PDF or DOCX under 5 MB."),
    onDrop: async ([file]) => {
      if (!file) return;
      setError("");
      setLoading(true);
      setDraft(null);
      try {
        const parsed = file.name.endsWith(".docx")
          ? await parseDocxResume(file)
          : await parsePdfResume(file);
        setDraft(parsed);
      } catch {
        setError("Could not parse this file. Try a different PDF or DOCX.");
      } finally {
        setLoading(false);
      }
    },
  });

  function apply() {
    if (!draft) return;
    if (!confirm(`Replace current resume data with imported draft for "${draft.personalInfo.fullName || "this candidate"}"?`)) return;
    (Object.keys(draft) as Array<keyof ResumeData>).forEach((key) => updateField(key, draft[key]));
    setDraft(null);
  }

  return (
    <Card>
      <CardContent className="space-y-3">
        <div>
          <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-600">Upload</p>
          <h3 className="mt-1 text-xl font-light uppercase tracking-tight text-foreground">Import resume</h3>
        </div>
        <div
          {...getRootProps()}
          className={`cursor-pointer border border-dashed p-5 text-center text-sm font-light transition-colors ${
            isDragActive ? "border-foreground bg-foreground/[0.05] text-foreground" : "border-border text-zinc-500 hover:border-zinc-500"
          }`}
        >
          <input {...getInputProps()} />
          {loading ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 size={16} className="animate-spin" /> Parsing file...
            </span>
          ) : (
            <span className="inline-flex flex-col items-center gap-1">
              <UploadCloud size={20} />
              <span>Drop PDF or DOCX here, or click to browse</span>
              <span className="text-xs text-zinc-600">Max 5 MB</span>
            </span>
          )}
        </div>

        {error && <p className="text-sm text-red-400">{error}</p>}

        {draft && !loading && (
          <div className="border border-dashed border-border bg-foreground/[0.03] p-3 text-sm">
            <p className="font-light text-foreground">
              Detected: {draft.personalInfo.fullName || "Unnamed candidate"}
            </p>
            {draft.personalInfo.title && (
              <p className="text-zinc-400">{draft.personalInfo.title}</p>
            )}
            <p className="mt-1 text-xs text-zinc-500">
              {draft.experience.length} experience · {draft.skills.length} skill groups · {draft.education.length} education
            </p>
            <Button size="sm" className="mt-3" onClick={apply}>
              Apply imported draft
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
