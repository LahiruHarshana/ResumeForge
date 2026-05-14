"use client";

import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function AISuggestionCard({
  label,
  suggestion,
  onAccept,
  onDismiss,
}: {
  label: string;
  suggestion: string;
  onAccept: (text: string) => void;
  onDismiss: () => void;
}) {
  return (
    <Card className="border-border bg-foreground/[0.03]">
      <CardContent className="space-y-3">
        <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">{label}</p>
        <p className="whitespace-pre-wrap text-sm font-light leading-6 text-foreground/70">{suggestion}</p>
        <div className="flex gap-2">
          <Button size="sm" onClick={() => onAccept(suggestion)}>
            <Check size={14} /> Use this
          </Button>
          <Button size="sm" variant="ghost" onClick={onDismiss}>
            <X size={14} /> Dismiss
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
