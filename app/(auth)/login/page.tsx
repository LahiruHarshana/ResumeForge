"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
export default function LoginPage() {
  const router = useRouter();

  function demoLogin() {
    document.cookie = "resumeforge-demo-session=1; path=/; max-age=2592000; SameSite=Lax";
    const next = new URLSearchParams(window.location.search).get("next") || "/dashboard";
    router.push(next);
  }

  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-6 pt-20">
      <div className="w-full max-w-md">

        <div className="border border-dashed border-border p-8 md:p-10">
          <div className="border-b border-dashed border-border pb-6 mb-8">
            <h1 className="text-2xl font-light uppercase tracking-tight text-foreground">Welcome back</h1>
            <p className="text-[10px] font-mono text-muted-foreground mt-2 uppercase tracking-widest">
              Demo mode · data stored locally in browser
            </p>
          </div>

          <div className="space-y-7">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-3">
                Email
              </label>
              <input
                defaultValue="demo@resumeforge.local"
                aria-label="Email"
                className="w-full bg-transparent border-0 border-b border-border py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-foreground transition-colors"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-3">
                Password
              </label>
              <input
                defaultValue="password"
                type="password"
                aria-label="Password"
                className="w-full bg-transparent border-0 border-b border-border py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-foreground transition-colors"
              />
            </div>

            <button
              onClick={demoLogin}
              className="inline-flex items-center justify-center gap-3 bg-primary text-primary-foreground text-[10px] font-medium uppercase tracking-widest w-full py-4 hover:bg-primary/90 transition-colors group mt-2"
            >
              Continue in demo mode
              <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
              <Link href="/forgot-password" className="hover:text-foreground transition-colors">
                Forgot password?
              </Link>
              <Link href="/signup" className="hover:text-foreground transition-colors">
                Create account
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
