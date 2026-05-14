import * as React from "react";
import { cn } from "@/lib/utils";

const variants = {
  default: "border-border bg-muted text-muted-foreground",
  success: "border-border bg-muted/50 text-foreground/70",
  warning: "border-border bg-muted/50 text-muted-foreground",
  danger: "border-red-900 bg-red-950/50 text-red-400",
  primary: "border-border bg-foreground/10 text-foreground",
};

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  variant?: keyof typeof variants;
};

export function Badge({ variant = "default", ...props }: BadgeProps) {
  return (
    <span
      {...props}
      className={cn(
        "inline-flex items-center border border-dashed px-2.5 py-1 text-[10px] font-mono uppercase tracking-widest",
        variants[variant],
        props.className
      )}
    />
  );
}
