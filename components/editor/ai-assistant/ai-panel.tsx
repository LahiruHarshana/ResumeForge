"use client";

import { useState } from "react";
import { BookOpen, FileText, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/input";
import { useResumeStore } from "@/stores/resume-store";
import { AISuggestionCard } from "@/components/editor/ai-assistant/ai-suggestion-card";

type Mode = "summary" | "cover-letter" | "interview" | null;

export function AIPanel() {
  const data = useResumeStore((state) => state.data);
  const updateField = useResumeStore((state) => state.updateField);
  const [mode, setMode] = useState<Mode>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ label: string; text: string } | null>(null);
  const [error, setError] = useState("");

  async function call(endpoint: string, body: object, m: Mode) {
    setMode(m);
    setLoading(true);
    setResult(null);
    setError("");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        body: JSON.stringify(body),
        headers: { "Content-Type": "application/json" },
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Request failed");
      return json;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      return null;
    } finally {
      setLoading(false);
    }
  }

  async function generateSummary() {
    const json = await call("/api/ai/generate-summary", { data }, "summary");
    if (json?.summary) setResult({ label: "AI-generated summary", text: json.summary });
  }

  async function generateCoverLetter() {
    const json = await call("/api/ai/cover-letter", { data, jobDescription: "General application" }, "cover-letter");
    if (json?.coverLetter) setResult({ label: "Cover letter draft", text: json.coverLetter });
  }

  async function generateInterviewQs() {
    const json = await call("/api/ai/interview-questions", { data }, "interview");
    if (json?.questions) setResult({ label: "Interview questions", text: (json.questions as string[]).join("\n\n") });
  }

  return (
    <Card>
      <CardContent className="space-y-3">
        <div>
          <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-600">Writing tools</p>
          <h3 className="mt-1 text-xl font-light uppercase tracking-tight text-foreground">AI assistant</h3>
        </div>
        <p className="text-xs font-light text-zinc-500">
          {process.env.NEXT_PUBLIC_APP_URL ? "Groq AI" : "Template mode"} — review before applying.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" onClick={generateSummary} disabled={loading}>
            {loading && mode === "summary" ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
            Summary
          </Button>
          <Button size="sm" variant="secondary" onClick={generateCoverLetter} disabled={loading}>
            {loading && mode === "cover-letter" ? <Loader2 size={14} className="animate-spin" /> : <FileText size={14} />}
            Cover letter
          </Button>
          <Button size="sm" variant="secondary" onClick={generateInterviewQs} disabled={loading}>
            {loading && mode === "interview" ? <Loader2 size={14} className="animate-spin" /> : <BookOpen size={14} />}
            Interview Qs
          </Button>
        </div>

        {error && <p className="border border-dashed border-red-900 bg-red-950/30 p-3 text-sm text-red-400">{error}</p>}

        {result && !loading && (
          <AISuggestionCard
            label={result.label}
            suggestion={result.text}
            onAccept={(text) => {
              if (mode === "summary") updateField("summary", text);
              setResult(null);
            }}
            onDismiss={() => setResult(null)}
          />
        )}

        {mode === "interview" && result && (
          <Textarea
            readOnly
            value={result.text}
            rows={8}
            className="text-xs"
            aria-label="Interview questions"
          />
        )}
      </CardContent>
    </Card>
  );
}
