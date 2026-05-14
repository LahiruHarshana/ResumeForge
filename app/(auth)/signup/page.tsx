"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

export default function SignupPage() {
  const router = useRouter();

  function handleSignup() {
    document.cookie = "resumeforge-demo-session=1; path=/; max-age=2592000; SameSite=Lax";
    router.push("/dashboard");
  }

  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-6 pt-20">
      <div className="w-full max-w-md">
        <div className="border border-dashed border-border p-8 md:p-10">
          <div className="border-b border-dashed border-border pb-6 mb-8">
            <h1 className="text-2xl font-light uppercase tracking-tight text-foreground">Create your workspace</h1>
            <p className="text-[10px] font-mono text-muted-foreground mt-2 uppercase tracking-widest">
              Demo signup · data stored locally in browser
            </p>
          </div>

          <div className="space-y-7">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-3">
                Name
              </label>
              <input
                placeholder="Jane Doe"
                aria-label="Name"
                className="w-full bg-transparent border-0 border-b border-border py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-foreground transition-colors"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-3">
                Email
              </label>
              <input
                placeholder="you@example.com"
                aria-label="Email"
                className="w-full bg-transparent border-0 border-b border-border py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-foreground transition-colors"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-3">
                Password
              </label>
              <input
                placeholder="••••••••"
                type="password"
                aria-label="Password"
                className="w-full bg-transparent border-0 border-b border-border py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-foreground transition-colors"
              />
            </div>

            <button
              onClick={handleSignup}
              className="inline-flex items-center justify-center gap-3 bg-primary text-primary-foreground text-[10px] font-medium uppercase tracking-widest w-full py-4 hover:bg-primary/90 transition-colors group mt-2"
            >
              Create account
              <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <p className="text-center text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
              Already have an account?{" "}
              <Link href="/login" className="text-foreground hover:text-foreground/80 transition-colors">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
