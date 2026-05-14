"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-5 text-center text-foreground">
      <div>
        <p className="mb-3 text-[10px] font-mono uppercase tracking-widest text-zinc-600">Error</p>
        <h1 className="text-4xl font-light uppercase tracking-tight">Something went wrong</h1>
        <p className="mt-3 text-sm font-light text-zinc-500">Try reloading the page.</p>
        {error?.message && (
          <pre className="mx-auto mt-4 max-h-56 max-w-xl overflow-auto whitespace-pre-wrap border border-dashed border-border p-3 text-left text-xs font-light text-muted-foreground">
            {[error.message, error.stack].filter(Boolean).join("\n\n")}
          </pre>
        )}
        <Button className="mt-6" onClick={reset}>Retry</Button>
      </div>
    </main>
  );
}
