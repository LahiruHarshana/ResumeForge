"use client";

import { useState } from "react";
import { Loader2, SearchCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useResumeStore } from "@/stores/resume-store";
import { addJobMatch } from "@/lib/local-db";

type Match = {
  matchScore: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  suggestions: string[];
  improvedSummary?: string;
};

export function JobMatcherPanel({ resumeId }: { resumeId: string }) {
  const data = useResumeStore((state) => state.data);
  const [jobDescription, setJobDescription] = useState("");
  const [match, setMatch] = useState<Match | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function analyze() {
    setLoading(true);
    setError("");
    setMatch(null);
    try {
      const res = await fetch("/api/ai/job-match", {
        method: "POST",
        body: JSON.stringify({ data, jobDescription }),
        headers: { "Content-Type": "application/json" },
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Analysis failed");
      setMatch(json);
      addJobMatch(resumeId, {
        jobDescription,
        matchScore: json.matchScore ?? 0,
        matchedKeywords: json.matchedKeywords ?? [],
        missingKeywords: json.missingKeywords ?? [],
        suggestions: json.suggestions ?? [],
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  const scoreColor =
    match && match.matchScore >= 70
      ? "text-foreground"
      : match && match.matchScore >= 45
      ? "text-foreground/70"
      : "text-red-400";

  return (
    <Card>
      <CardContent className="space-y-3">
        <div>
          <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-600">Target role</p>
          <h3 className="mt-1 text-xl font-light uppercase tracking-tight text-foreground">Job matcher</h3>
        </div>
        <Textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste a job description to compare keywords and fit."
          rows={4}
        />
        <Button size="sm" onClick={analyze} disabled={jobDescription.length < 10 || loading}>
          {loading ? <Loader2 size={14} className="animate-spin" /> : <SearchCheck size={14} />}
          {loading ? "Analyzing..." : "Analyze"}
        </Button>

        {error && <p className="border border-dashed border-red-900 bg-red-950/30 p-3 text-sm text-red-400">{error}</p>}

        {match && (
          <div className="space-y-3">
            <p className={`text-3xl font-light ${scoreColor}`}>{match.matchScore}% match</p>
            {match.missingKeywords.length > 0 && (
              <div>
                <p className="mb-2 text-[10px] font-mono uppercase tracking-widest text-zinc-500">Missing keywords</p>
                <div className="flex flex-wrap gap-1">
                  {match.missingKeywords.slice(0, 12).map((word) => (
                    <Badge key={word} variant="warning">{word}</Badge>
                  ))}
                </div>
              </div>
            )}
            {match.matchedKeywords.length > 0 && (
              <div>
                <p className="mb-2 text-[10px] font-mono uppercase tracking-widest text-zinc-500">Matched keywords</p>
                <div className="flex flex-wrap gap-1">
                  {match.matchedKeywords.slice(0, 8).map((word) => (
                    <Badge key={word} variant="success">{word}</Badge>
                  ))}
                </div>
              </div>
            )}
            {match.suggestions.length > 0 && (
              <div className="space-y-1">
                <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Suggestions</p>
                {match.suggestions.map((item) => (
                  <p key={item} className="text-sm font-light text-zinc-400">- {item}</p>
                ))}
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
