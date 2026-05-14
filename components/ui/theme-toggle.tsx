"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="h-9 w-9" />;

  const isDark = resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle theme"
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center border border-dashed border-border text-muted-foreground transition-all duration-200 hover:border-foreground hover:text-foreground",
        className
      )}
    >
      {isDark
        ? <Sun size={13} strokeWidth={1.4} />
        : <Moon size={13} strokeWidth={1.4} />
      }
    </button>
  );
}
