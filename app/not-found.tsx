import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-5 text-center text-foreground">
      <div>
        <p className="mb-3 text-[10px] font-mono uppercase tracking-widest text-zinc-600">404</p>
        <h1 className="text-4xl font-light uppercase tracking-tight">Page not found</h1>
        <p className="mt-3 text-sm font-light text-zinc-500">That page is not available.</p>
        <Link className="mt-6 inline-block" href="/"><Button>Go home</Button></Link>
      </div>
    </main>
  );
}
