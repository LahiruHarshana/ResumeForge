import type { ATSIssue } from "@/types/ats";
import { Badge } from "@/components/ui/badge";

const severityVariant: Record<ATSIssue["severity"], "danger" | "warning" | "default"> = {
  high: "danger",
  medium: "warning",
  low: "default",
};

export function IssuesList({ issues }: { issues: ATSIssue[] }) {
  if (issues.length === 0) return null;
  return (
    <div className="space-y-2">
      <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Issues</p>
      {issues.slice(0, 6).map((issue) => (
        <div key={issue.id} className="border border-dashed border-border p-3">
          <div className="flex items-center gap-2">
            <Badge variant={severityVariant[issue.severity]}>{issue.severity}</Badge>
            <span className="text-sm font-light text-foreground">{issue.title}</span>
          </div>
          <p className="mt-2 text-xs font-light leading-relaxed text-zinc-500">{issue.suggestion}</p>
        </div>
      ))}
    </div>
  );
}
