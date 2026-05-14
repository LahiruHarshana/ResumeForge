import Link from "next/link";
import { BarChart3, FileText, Home, LogOut } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 hidden w-60 border-r border-dashed border-border bg-background p-6 md:flex flex-col">
        <Link href="/dashboard" className="text-base font-light uppercase tracking-tight text-foreground">
          ResumeForge
        </Link>

        <nav className="mt-10 flex flex-col gap-1 text-[10px] font-mono uppercase tracking-widest">
          <Link
            className="flex items-center gap-3 px-3 py-3 text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-colors"
            href="/dashboard"
          >
            <Home size={13} /> Dashboard
          </Link>
          <Link
            className="flex items-center gap-3 px-3 py-3 text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-colors"
            href="/dashboard/analytics"
          >
            <BarChart3 size={13} /> Analytics
          </Link>
          <Link
            className="flex items-center gap-3 px-3 py-3 text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-colors"
            href="/templates"
          >
            <FileText size={13} /> Templates
          </Link>
        </nav>

        <div className="mt-auto space-y-4">
          <div className="flex items-center justify-between border-t border-dashed border-border pt-4">
            <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Theme</span>
            <ThemeToggle />
          </div>
          <a
            href="/login"
            className="flex items-center gap-3 px-3 py-3 text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-colors text-[10px] font-mono uppercase tracking-widest"
          >
            <LogOut size={13} /> Sign out
          </a>
        </div>
      </aside>

      <main className="md:pl-60 min-h-screen bg-background text-foreground">{children}</main>
    </div>
  );
}
