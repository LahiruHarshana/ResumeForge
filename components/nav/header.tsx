"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BackButton } from "@/components/ui/back-button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { siteConfig } from "@/lib/site-config";

export function NavHeader() {
  const pathname = usePathname();
  const [canGoBack, setCanGoBack] = React.useState(false);

  React.useEffect(() => {
    setCanGoBack(typeof window !== "undefined" && window.history.length > 1);
  }, [pathname]);

  // Skip: home has its own nav; dashboard & editor have their own app shells
  if (
    pathname === "/" ||
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/editor")
  ) return null;

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-dashed border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 md:px-12 relative">
        <div className="flex items-center gap-3">
          {canGoBack ? <BackButton /> : null}
          <Link href="/" className="z-20 text-base font-light uppercase tracking-[0.32em] text-foreground/80">
            {siteConfig.name}
          </Link>
        </div>

        <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-12 text-[10px] font-mono uppercase tracking-[0.22em] text-foreground/70 md:flex">
          {siteConfig.nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-foreground transition-colors">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="z-20 flex items-center gap-3">
          <ThemeToggle className="border-foreground/30 text-foreground/70 hover:border-foreground hover:text-foreground" />
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-5 py-4 text-[10px] font-medium uppercase tracking-widest transition-colors hover:bg-primary/90 group"
          >
            Open app
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default NavHeader;
