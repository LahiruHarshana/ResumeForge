"use client";

import { useState } from "react";
import { Eye, EyeOff, Lock, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { ResumeRecord } from "@/types/resume";
import { updatePublicSettings } from "@/lib/local-db";
import { slugifyText } from "@/lib/utils";

function saveWithPassword(resumeId: string, isPublic: boolean, slug: string, password: string) {
  const records: ResumeRecord[] = JSON.parse(
    typeof window !== "undefined" ? (window.localStorage.getItem("resumeforge.records.v1") ?? "[]") : "[]"
  );
  const next = records.map((r) =>
    r.id === resumeId ? { ...r, isPublic, publicSlug: slug, passwordHash: password || undefined, updatedAt: new Date().toISOString() } : r
  );
  window.localStorage.setItem("resumeforge.records.v1", JSON.stringify(next));
}

export function PublicSettingsDialog({ resume, onChange }: { resume: ResumeRecord; onChange: () => void }) {
  const [slug, setSlug] = useState(resume.publicSlug ?? slugifyText(resume.title));
  const [password, setPassword] = useState(resume.passwordHash ?? "");
  const [showPassword, setShowPassword] = useState(false);
  const url = `${typeof window !== "undefined" ? window.location.origin : ""}/r/${slug}`;

  function publish() {
    saveWithPassword(resume.id, true, slugifyText(slug), password);
    onChange();
  }

  function unpublish() {
    updatePublicSettings(resume.id, false, slug);
    onChange();
  }

  return (
    <Card>
      <CardContent className="space-y-3">
        <div>
          <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-600">Publish</p>
          <h3 className="mt-1 text-xl font-light uppercase tracking-tight text-foreground">Public sharing</h3>
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Public URL slug</label>
          <Input
            value={slug}
            onChange={(e) => setSlug(slugifyText(e.target.value))}
            placeholder="your-name-resume"
            aria-label="Public slug"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Password protection (optional)</label>
          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Leave blank for no password"
              aria-label="Resume password"
            />
            <button
              className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-500 transition-colors hover:text-foreground"
              onClick={() => setShowPassword((v) => !v)}
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </div>
          {password && (
            <p className="flex items-center gap-1 text-xs font-light text-zinc-500">
              <Lock size={10} /> Visitors must enter this password to view.
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" onClick={publish}>
            <Share2 size={14} /> Publish
          </Button>
          <Button size="sm" variant="secondary" onClick={unpublish}>
            Unpublish
          </Button>
        </div>
        {resume.isPublic && (
          <a className="block break-all text-sm font-light text-foreground/70 underline decoration-zinc-700 underline-offset-4 transition-colors hover:text-foreground" href={url} target="_blank" rel="noreferrer">
            {url}
          </a>
        )}
      </CardContent>
    </Card>
  );
}
