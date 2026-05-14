import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ForgotPasswordPage() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-6 pt-20">
      <div className="w-full max-w-md">
        <div className="border border-dashed border-border p-8 md:p-10">
          <div className="border-b border-dashed border-border pb-6 mb-8">
            <h1 className="text-2xl font-light uppercase tracking-tight text-foreground">Reset password</h1>
            <p className="text-[10px] font-mono text-muted-foreground mt-2 uppercase tracking-widest">
              In production this sends a reset email through your auth provider.
            </p>
          </div>

          <div className="space-y-7">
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

            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-3 bg-primary text-primary-foreground text-[10px] font-medium uppercase tracking-widest w-full py-4 hover:bg-primary/90 transition-colors group"
            >
              Back to login
              <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
