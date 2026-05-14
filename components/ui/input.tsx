import * as React from "react";
import { cn } from "@/lib/utils";

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        "w-full bg-transparent border-0 border-b border-border px-0 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-foreground transition-colors",
        props.className
      )}
    />
  );
}

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={cn(
        "w-full bg-transparent border-0 border-b border-border px-0 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-foreground transition-colors resize-none",
        props.className
      )}
    />
  );
}
