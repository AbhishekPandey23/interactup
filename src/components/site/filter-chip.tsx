"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** A pill toggle for filters and single-choice pickers. */
export function FilterChip({
  active,
  onClick,
  children,
  className,
}: {
  active: boolean;
  onClick?: () => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Button
      type="button"
      variant="outline"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "h-10 rounded-full px-4 text-sm",
        active && "border-foreground bg-foreground text-background hover:bg-foreground/90 hover:text-background",
        className
      )}
    >
      {children}
    </Button>
  );
}
