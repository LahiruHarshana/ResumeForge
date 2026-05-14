"use client";

import type { ResumeRecord } from "@/types/resume";
import { Card, CardContent } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";

export function VersionHistoryPanel({ resume }: { resume: ResumeRecord }) {
  return (
    <Card>
      <CardContent>
        <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-600">Snapshots</p>
        <h3 className="mt-1 text-xl font-light uppercase tracking-tight text-foreground">Versions</h3>
        <div className="mt-4 space-y-2 text-sm font-light text-zinc-500">
          {resume.versions.length === 0 && <p>No manual snapshots yet.</p>}
          {resume.versions.slice(0, 5).map((version) => <p key={version.id}>{version.message} - {formatDate(version.createdAt)}</p>)}
        </div>
      </CardContent>
    </Card>
  );
}
