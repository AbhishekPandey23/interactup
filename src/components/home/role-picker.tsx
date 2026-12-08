"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Building2, GraduationCap, Megaphone, Rocket } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import type { Role, RoleId } from "@/content/types";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "interactup-role";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

function readSaved() {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    // Storage can be blocked (private mode, strict settings); fall back to the default path.
    return null;
  }
}

const roleStyle: Record<RoleId, { icon: typeof GraduationCap; tint: string; ring: string }> = {
  student: { icon: GraduationCap, tint: "bg-accent text-accent-foreground", ring: "ring-primary" },
  college: { icon: Building2, tint: "bg-college-soft text-college-soft-foreground", ring: "ring-college" },
  brand: { icon: Megaphone, tint: "bg-brand-soft text-brand-soft-foreground", ring: "ring-brand" },
  founder: { icon: Rocket, tint: "bg-founder-soft text-founder-soft-foreground", ring: "ring-founder" },
};

export function RolePicker({ roles }: { roles: Role[] }) {
  // Remember the visitor's path between visits (light, per-browser convenience).
  const saved = useSyncExternalStore(subscribe, readSaved, () => null);
  const [picked, setPicked] = useState<RoleId | null>(null);
  const savedValid = saved && roles.some((r) => r.id === saved) ? (saved as RoleId) : null;
  const selected: RoleId = picked ?? savedValid ?? "student";

  function choose(id: RoleId) {
    setPicked(id);
    try {
      window.localStorage.setItem(STORAGE_KEY, id);
    } catch {
      /* storage unavailable: the choice still applies for this visit */
    }
  }

  const role = roles.find((r) => r.id === selected) ?? roles[0];

  return (
    <section id="paths" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6">
      <h2 className="text-3xl font-bold sm:text-4xl">One door, four paths</h2>
      <p className="mt-2 text-muted-foreground">Tell us who you are and we will show you where to start.</p>

      <div role="group" aria-label="Who are you?" className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {roles.map((r) => {
          const style = roleStyle[r.id];
          const Icon = style.icon;
          const active = r.id === selected;
          return (
            <Button
              key={r.id}
              type="button"
              variant="outline"
              aria-pressed={active}
              aria-controls="path-panel"
              onClick={() => choose(r.id)}
              className={cn(
                "h-auto flex-col items-start justify-start gap-3 rounded-2xl bg-card p-4 text-left font-normal whitespace-normal transition-shadow hover:bg-card hover:shadow-md",
                active && cn("shadow-md ring-2", style.ring)
              )}
            >
              <span className={cn("grid size-10 place-items-center rounded-xl", style.tint)}>
                <Icon className="size-5" />
              </span>
              <span>
                <span className="block text-sm text-muted-foreground">I&apos;m a</span>
                <span className="block text-lg font-semibold">{r.label}</span>
              </span>
            </Button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={role.id}
          id="path-panel"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="mt-6 rounded-3xl border border-border bg-card p-6 sm:p-8"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <h3 className="text-2xl font-bold sm:text-3xl">{role.tagline}</h3>
              <p className="mt-2 text-muted-foreground">{role.pitch}</p>
            </div>
            <Link
              href={role.primaryCta.href}
              className={cn(buttonVariants({ size: "lg" }), "h-11 shrink-0 rounded-full px-5")}
            >
              {role.primaryCta.label} <ArrowRight data-icon="inline-end" />
            </Link>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {role.highlights.map((h) => (
              <Link
                key={h.title}
                href={h.href}
                className="group rounded-2xl bg-muted p-4 transition-colors hover:bg-accent"
              >
                <p className="font-semibold">{h.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{h.body}</p>
                <ArrowRight className="mt-3 size-4 text-primary transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
