"use client";

import type { ATSScoreResult, ATSCategory } from "@/types/ats";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ScoreBar } from "@/components/editor/ats-panel/score-bar";
import { IssuesList } from "@/components/editor/ats-panel/issues-list";

function ScoreCircle({ score }: { score: number }) {
  const color =
    score >= 80 ? "border-zinc-300 text-foreground" : score >= 60 ? "border-zinc-600 text-foreground/70" : "border-red-900 text-red-400";
  return (
    <div className={`grid h-16 w-16 place-items-center rounded-none border text-xl font-light ${color}`}>
      {score}
    </div>
  );
}

export function ATSScorePanel({ result }: { result: ATSScoreResult }) {
  const categories = Object.keys(result.breakdown) as ATSCategory[];

  return (
    <Card>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-600">Analysis</p>
            <h3 className="mt-1 text-xl font-light uppercase tracking-tight text-foreground">ATS score</h3>
            <p className="mt-1 text-xs font-light text-zinc-500">Helpful estimate, not a guarantee.</p>
          </div>
          <ScoreCircle score={result.score} />
        </div>

        <div className="space-y-3">
          {categories.map((cat) => (
            <ScoreBar key={cat} category={cat} value={result.breakdown[cat]} />
          ))}
        </div>

        <IssuesList issues={result.issues} />

        {result.missingKeywords.length > 0 && (
          <div>
            <p className="mb-2 text-[10px] font-mono uppercase tracking-widest text-zinc-500">Missing keywords</p>
            <div className="flex flex-wrap gap-1">
              {result.missingKeywords.slice(0, 12).map((word) => (
                <Badge key={word} variant="warning">{word}</Badge>
              ))}
            </div>
          </div>
        )}

        {result.matchedKeywords.length > 0 && (
          <div>
            <p className="mb-2 text-[10px] font-mono uppercase tracking-widest text-zinc-500">Matched keywords</p>
            <div className="flex flex-wrap gap-1">
              {result.matchedKeywords.slice(0, 8).map((word) => (
                <Badge key={word} variant="success">{word}</Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
