import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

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
      <div className={cn("mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16", innerClassName)}>{children}</div>
    </section>
  );
}

export function SectionHeader({
  title,
  lead,
  action,
  className,
}: {
  title: string;
  lead?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold text-balance sm:text-4xl">{title}</h2>
        {lead && <p className="mt-2 text-pretty text-muted-foreground">{lead}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
