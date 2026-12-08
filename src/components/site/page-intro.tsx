import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { IntroDial } from "./intro-dial";
import { pageNumber } from "./nav-links";

/** Wraps `pill` (a word or phrase inside `title`) in the violet pill used on the home page. */
function withPill(title: string, pill?: string) {
  if (!pill || !title.includes(pill)) return title;
  const [before, after] = title.split(pill);
  return (
    <>
      {before}
      <span className="inline-block rounded-full bg-violet px-[0.2em] pb-[0.05em] text-violet-foreground">{pill}</span>
      {after}
    </>
  );
}

/**
 * The top of every inner page, in the home page's language: a mono caption with the page's place in the site,
 * a big tight headline (optionally with a pill word), one line, the actions, and a quarter dial on the right.
 */
export function PageIntro({
  title,
  lead,
  caption,
  pill,
  path,
  children,
  className,
}: {
  title: string;
  lead: string;
  /** Mono line above the headline */
  caption?: string;
  /** A word or phrase in the title to highlight */
  pill?: string;
  /** This page's route, used for its "(04/15)" number */
  path?: string;
  children?: ReactNode;
  className?: string;
}) {
  const place = path ? pageNumber(path) : null;
  return (
    <div className={cn("relative mx-auto max-w-6xl px-4 pt-12 pb-8 sm:px-6 sm:pt-16 lg:pb-12", className)}>
      <div className="relative z-10 max-w-3xl">
        <p className="label-mono text-muted-foreground">
          {place && <span className="mr-2 text-foreground">({place.label})</span>}
          {caption ?? "InteractUp"}
        </p>
        <h1 className="mt-4 text-5xl leading-[0.95] text-balance sm:text-7xl">{withPill(title, pill)}</h1>
        <p className="mt-5 max-w-2xl text-lg text-pretty text-muted-foreground">{lead}</p>
        {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
      </div>
      {place && (
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[22rem] overflow-hidden pt-6 lg:block xl:-right-10">
          <IntroDial number={place.number} />
        </div>
      )}
    </div>
  );
}
