import Image from "next/image";
import type { ReactNode } from "react";
import { CountUp } from "@/components/motion/count-up";
import { cn } from "@/lib/utils";
import { NumberTag } from "./number-tag";

// Shared building blocks for inner pages, in the home page's NiceCrate-style language.

/** A dark strip of key facts: big value, small mono label. Numeric values can count up. */
export function FactStrip({
  facts,
  className,
}: {
  facts: { value: string | number; suffix?: string; label: string }[];
  className?: string;
}) {
  return (
    <dl
      className={cn(
        "grid grid-cols-2 overflow-hidden rounded-3xl bg-foreground text-background",
        facts.length >= 4 ? "md:grid-cols-4" : "md:grid-cols-3",
        className
      )}
    >
      {facts.map((fact, i) => (
        <div
          key={fact.label}
          className={cn(
            "flex flex-col p-5 sm:p-6",
            i % 2 === 1 && "border-l border-background/15",
            i >= 2 && "border-t border-background/15 md:border-t-0",
            i === 2 && "md:border-l"
          )}
        >
          <dt className="label-mono text-background/60">{fact.label}</dt>
          <dd className="order-first font-heading text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
            {typeof fact.value === "number" ? <CountUp value={fact.value} suffix={fact.suffix} /> : fact.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** A numbered list with hairlines, like a spec sheet. */
export function SpecList({
  title,
  items,
  tone = "primary",
  className,
}: {
  title?: string;
  items: (string | { title: string; body?: string })[];
  tone?: "primary" | "violet";
  className?: string;
}) {
  return (
    <div className={className}>
      {title && <h3 className="label-mono mb-4 text-muted-foreground">{title}</h3>}
      <ol className="border-t border-foreground/15">
        {items.map((item, i) => {
          const entry = typeof item === "string" ? { title: item } : item;
          return (
            <li key={entry.title} className="flex items-baseline gap-4 border-b border-foreground/15 py-3.5">
              <span className={cn("font-mono text-xs font-semibold", tone === "primary" ? "text-primary" : "text-violet")}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>
                <span className="block text-lg font-medium tracking-tight">{entry.title}</span>
                {entry.body && <span className="mt-0.5 block text-muted-foreground">{entry.body}</span>}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Three real photos, overlapped and tilted, with a coral number tag. Decorative. */
export function PhotoStack({
  main,
  left,
  right,
  tag,
  className,
}: {
  main: string;
  left: { src: string; width: number; height: number };
  right: { src: string; width: number; height: number };
  tag?: number;
  className?: string;
}) {
  return (
    <div aria-hidden className={cn("relative mx-auto aspect-[5/4] w-full max-w-lg", className)}>
      <div className="absolute inset-x-[6%] top-0 bottom-[14%] overflow-hidden rounded-[2rem] shadow-2xl ring-4 ring-card">
        <Image src={main} alt="" fill priority sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
      </div>
      <div className="absolute bottom-0 left-0 w-[40%] -rotate-6 overflow-hidden rounded-2xl shadow-xl ring-4 ring-card">
        <Image src={left.src} alt="" width={left.width} height={left.height} sizes="16rem" className="h-auto w-full" />
      </div>
      <div className="absolute right-0 bottom-[4%] w-[36%] rotate-3 overflow-hidden rounded-2xl shadow-xl ring-4 ring-card">
        <Image src={right.src} alt="" width={right.width} height={right.height} sizes="14rem" className="h-auto w-full" />
      </div>
      {tag !== undefined && <NumberTag n={tag} className="absolute -top-3 right-[2%] h-12 min-w-14 text-lg" />}
    </div>
  );
}

/** Steps joined by a line, each with a coral number tag. Horizontal on wide screens, vertical on phones. */
export function StepTrack({ steps, className }: { steps: { title: string; body: string }[]; className?: string }) {
  return (
    <ol className={cn("relative grid gap-6 md:gap-4", steps.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4", className)}>
      <span aria-hidden className="absolute top-[1.125rem] right-[8%] left-[8%] hidden h-px bg-foreground/25 md:block" />
      {steps.map((step, i) => (
        <li key={step.title} className="relative flex gap-4 md:flex-col md:items-start md:gap-5">
          <NumberTag n={i + 1} className="relative shrink-0" />
          <div>
            <h3 className="text-2xl leading-tight font-semibold tracking-tight">{step.title}</h3>
            <p className="mt-1 text-muted-foreground">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Two-column intro used by pages with photos: copy on the left, a visual on the right. */
export function SplitIntro({
  caption,
  place,
  title,
  pill,
  lead,
  actions,
  visual,
}: {
  caption: string;
  place?: string;
  title: string;
  pill?: string;
  lead: string;
  actions?: ReactNode;
  visual: ReactNode;
}) {
  const [before, after] = pill && title.includes(pill) ? title.split(pill) : [title, ""];
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-12 pb-10 sm:px-6 sm:pt-16 lg:grid-cols-[1.05fr_1fr]">
      <div>
        <p className="label-mono text-muted-foreground">
          {place && <span className="mr-2 text-foreground">({place})</span>}
          {caption}
        </p>
        <h1 className="mt-4 text-5xl leading-[0.95] text-balance sm:text-7xl">
          {before}
          {pill && title.includes(pill) && (
            <span className="inline-block rounded-full bg-violet px-[0.2em] pb-[0.05em] text-violet-foreground">{pill}</span>
          )}
          {after}
        </h1>
        <p className="mt-5 text-lg text-pretty text-muted-foreground">{lead}</p>
        {actions && <div className="mt-7 flex flex-wrap gap-3">{actions}</div>}
      </div>
      {visual}
    </section>
  );
}
