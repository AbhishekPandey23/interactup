import type { ReactNode } from "react";
import { SplitReveal } from "@/components/motion/split-heading";
import { cn } from "@/lib/utils";
import { ChapterLabel } from "./number-tag";

/** Page-width container with the standard vertical rhythm. */
export function Section({
  id,
  className,
  innerClassName,
  children,
}: {
  id?: string;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("scroll-mt-20", className)}>
      <div className={cn("mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20", innerClassName)}>{children}</div>
    </section>
  );
}

export function SectionHeader({
  title,
  lead,
  action,
  className,
  index,
  kicker,
  animated = true,
}: {
  title: string;
  lead?: string;
  action?: ReactNode;
  className?: string;
  /** Section number on the page, shown as a black mono tag ("02") */
  index?: number;
  /** Short mono label next to the number */
  kicker?: string;
  /** Words rise in as the heading scrolls into view (only when it starts below the fold). On by default. */
  animated?: boolean;
}) {
  const titleClass = "text-4xl leading-[0.98] text-balance sm:text-5xl";
  return (
    <div className={cn("flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className="max-w-2xl">
        {index !== undefined && <ChapterLabel tag={String(index).padStart(2, "0")} label={kicker} className="mb-4" />}
        {animated ? <SplitReveal text={title} className={titleClass} /> : <h2 className={titleClass}>{title}</h2>}
        {lead &&
          (animated ? (
            <SplitReveal as="p" by="lines" delay={0.25} text={lead} className="mt-3 text-lg text-pretty text-muted-foreground" />
          ) : (
            <p className="mt-3 text-lg text-pretty text-muted-foreground">{lead}</p>
          ))}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
