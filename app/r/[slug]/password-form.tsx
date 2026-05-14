"use client";

import { useState } from "react";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function PasswordForm({ onSubmit }: { onSubmit: (password: string) => void }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);

  function handle() {
    if (!value.trim()) {
      setError(true);
      return;
    }
    setError(false);
    onSubmit(value);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-5 text-foreground">
      <Card className="w-full max-w-sm">
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <Lock className="text-zinc-400" size={20} />
            <h1 className="font-light uppercase tracking-tight">This resume is password protected</h1>
          </div>
          <Input
            type="password"
            placeholder="Enter password"
            value={value}
            onChange={(e) => { setValue(e.target.value); setError(false); }}
            onKeyDown={(e) => e.key === "Enter" && handle()}
            aria-label="Password"
            aria-invalid={error}
          />
          {error && <p className="text-sm text-red-400">Please enter the password.</p>}
          <Button className="w-full" onClick={handle}>
            View resume
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
