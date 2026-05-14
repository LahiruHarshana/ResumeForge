import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "icon";
};

export function Button({ className, variant = "primary", size = "md", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-none font-medium tracking-widest uppercase text-xs transition-colors focus:outline-none focus:ring-2 focus:ring-ring disabled:pointer-events-none disabled:opacity-50",
        variant === "primary" && "bg-primary text-primary-foreground border border-primary hover:bg-primary/90",
        variant === "secondary" && "bg-transparent text-foreground border border-dashed border-border hover:border-foreground hover:bg-foreground/5",
        variant === "ghost" && "bg-transparent text-muted-foreground border border-transparent hover:text-foreground hover:bg-foreground/5",
        variant === "danger" && "bg-transparent text-red-400 border border-dashed border-red-900 hover:bg-red-950/50 hover:text-red-300",
        size === "sm" && "h-9 px-4 text-[10px]",
        size === "md" && "h-10 px-6 text-[10px]",
        size === "icon" && "h-10 w-10",
        className
      )}
      {...props}
    />
  );
}
