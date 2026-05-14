"use client";

import { useEffect, useState } from "react";
import { listAnalytics, listResumes } from "@/lib/local-db";
import { formatDate } from "@/lib/utils";

type Event = ReturnType<typeof listAnalytics>[number];

export default function AnalyticsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [views, setViews] = useState(0);

  useEffect(() => {
    setEvents(listAnalytics());
    setViews(listResumes().reduce((sum, resume) => sum + resume.views, 0));
  }, []);

  const topReferrer = (() => {
    if (events.length === 0) return "Direct";

    const counts = new Map<string, number>();
    for (const event of events) {
      const key = event.referrer || "Direct";
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }

    let winner = "Direct";
    let maxCount = 0;
    for (const [referrer, count] of counts.entries()) {
      if (count > maxCount) {
        winner = referrer;
        maxCount = count;
      }
    }

    return winner;
  })();

  const statCards = [
    { label: "Total views", value: views },
    { label: "Recent events", value: events.length },
    { label: "Top referrer", value: topReferrer },
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="border-b border-dashed border-border pb-6 mb-10">
        <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-2">
          Your workspace
        </p>
        <h1 className="text-3xl font-light uppercase tracking-tight text-foreground">Analytics</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-3 mb-8">
        {statCards.map(({ label, value }) => (
          <div key={label} className="border border-dashed border-border p-6 hover:bg-foreground/[0.02] transition-colors">
            <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-3">{label}</p>
            {label === "Top referrer" ? (
              <p className="break-all text-xl font-light leading-relaxed text-zinc-200">{value}</p>
            ) : (
              <p className="text-3xl font-light text-foreground">{value}</p>
            )}
          </div>
        ))}
      </div>

      <div className="border border-dashed border-border p-6">
        <h2 className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-6">Recent views</h2>
        <div className="space-y-3">
          {events.length === 0 && (
            <p className="text-sm font-light text-zinc-600">No view events yet.</p>
          )}
          {events.map((event) => (
            <p key={event.id} className="border-b border-dashed border-zinc-900 pb-3 text-sm font-light text-zinc-400">
              <span className="font-mono text-[10px] text-zinc-600 uppercase tracking-widest mr-4">
                {formatDate(event.viewedAt)}
              </span>
              <span className="break-all">{event.referrer}</span>
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
