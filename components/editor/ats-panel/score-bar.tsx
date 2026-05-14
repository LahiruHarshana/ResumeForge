import type { ATSCategory } from "@/types/ats";

const MAX_SCORES: Record<ATSCategory, number> = {
  formatting: 20,
  keywords: 25,
  content: 20,
  completeness: 15,
  readability: 10,
  structure: 10,
};

const LABELS: Record<ATSCategory, string> = {
  formatting: "Formatting",
  keywords: "Keywords",
  content: "Content quality",
  completeness: "Completeness",
  readability: "Readability",
  structure: "Structure",
};

export function ScoreBar({ category, value }: { category: ATSCategory; value: number }) {
  const max = MAX_SCORES[category] ?? 20;
  const pct = Math.round((value / max) * 100);
  const color = pct >= 80 ? "bg-foreground" : pct >= 50 ? "bg-muted-foreground" : "bg-red-500";

  return (
    <div>
      <div className="mb-2 flex justify-between text-[10px] font-mono uppercase tracking-widest">
        <span className="text-muted-foreground">{LABELS[category]}</span>
        <span className="text-foreground/60">
          {value}/{max}
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden bg-muted">
        <div
          className={`h-1.5 transition-all ${color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
