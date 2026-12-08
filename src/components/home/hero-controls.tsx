"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ArrowRight } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import type { Role, RoleId } from "@/content/types";
import { readRole, setRole, subscribeRole } from "@/lib/role-store";
import { cn } from "@/lib/utils";

const dot: Record<RoleId, string> = {
  student: "bg-[var(--path-student)]",
  college: "bg-[var(--path-college)]",
  brand: "bg-[var(--path-brand)]",
  founder: "bg-[var(--path-founder)]",
};

export function useCurrentRole(roles: { id: RoleId }[]): RoleId {
  const saved = useSyncExternalStore(subscribeRole, readRole, () => null);
  return saved && roles.some((r) => r.id === saved) ? (saved as RoleId) : "student";
}

/**
 * The hero's live control: pick who you are and the line under it and the main button change.
 * Shared with the 3D bubbles (tapping one picks that path).
 */
export function HeroControls({
  roles,
  label,
  scrollLabel,
  scrollHref,
}: {
  roles: Role[];
  label: string;
  scrollLabel: string;
  scrollHref: string;
}) {
  const current = useCurrentRole(roles);
  const role = roles.find((r) => r.id === current) ?? roles[0];

  return (
    <div className="pointer-events-auto mt-8 flex flex-col items-center">
      <div role="group" aria-label="Who are you?" className="flex flex-wrap items-center justify-center gap-2">
        <span className="label-mono mr-1 text-muted-foreground">{label}</span>
        {roles.map((r) => {
          const active = r.id === current;
          return (
            <Button
              key={r.id}
              variant="outline"
              aria-pressed={active}
              onClick={() => setRole(r.id)}
              className={cn(
                "h-10 rounded-full bg-card/70 px-4 text-sm backdrop-blur",
                active && "border-foreground bg-foreground text-background hover:bg-foreground/90 hover:text-background"
              )}
            >
              <span aria-hidden className={cn("size-2 rounded-full", dot[r.id])} />
              {r.label}
            </Button>
          );
        })}
      </div>
      <p aria-live="polite" className="mt-4 text-sm font-medium text-muted-foreground">
        {role.tagline}
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link href={role.primaryCta.href} className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-full px-6 text-base")}>
          {role.primaryCta.label} <ArrowRight aria-hidden />
        </Link>
        <a
          href={scrollHref}
          className="label-mono inline-flex h-10 items-center rounded-full bg-foreground px-5 text-background transition-colors hover:bg-foreground/85"
        >
          {scrollLabel}
        </a>
      </div>
    </div>
  );
}
