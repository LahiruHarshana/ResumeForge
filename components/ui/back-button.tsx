"use client";

import * as React from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = {
  className?: string;
};

export function BackButton({ className }: Props) {
  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      window.history.back();
      return;
    }

    // Fallback: navigate to root
    window.location.href = "/";
  };

  return (
    <Button variant="ghost" size="icon" onClick={handleBack} className={className}>
      <ArrowLeft size={14} />
    </Button>
  );
}

export default BackButton;
