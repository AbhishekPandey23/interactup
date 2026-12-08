"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight } from "lucide-react";
import type { HomeContent } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * "Good questions": a big headline on the left and numbered questions on the right. One answer is open at a time;
 * the open one turns into a coral card with its number drawn large behind it.
 */
export function Faq({ content }: { content: HomeContent["faq"] }) {
  const [open, setOpen] = useState(0);
  const id = useId();

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <span className="label-mono rounded-full bg-primary px-3 py-1.5 text-primary-foreground">{content.label}</span>
        <h2 className="mt-6 text-6xl leading-[0.9] uppercase sm:text-8xl">
          {content.title[0]}
          <br />
          {content.title[1]}
        </h2>
        <p className="mt-6 max-w-sm text-lg text-muted-foreground">{content.lead}</p>
        <Link
          href={content.cta.href}
          className="mt-8 inline-flex h-14 items-center gap-3 rounded-full bg-foreground py-2 pr-2 pl-6 font-medium text-background transition-colors hover:bg-foreground/90"
        >
          {content.cta.label}
          <span className="grid size-10 place-items-center rounded-full bg-background text-foreground">
            <ArrowRight className="size-4" aria-hidden />
          </span>
        </Link>
      </div>

      <ol className="grid gap-2">
        {content.items.map((item, i) => {
          const isOpen = i === open;
          const n = String(i + 1).padStart(2, "0");
          return (
            <li key={item.q} className={cn("relative overflow-hidden rounded-[1.75rem] transition-colors duration-300", isOpen ? "bg-primary text-primary-foreground" : "bg-transparent")}>
              {isOpen && (
                <span aria-hidden className="pointer-events-none absolute -top-4 right-5 font-heading text-[7rem] leading-none font-medium tracking-[-0.06em] text-primary-foreground/25">
                  {n}
                </span>
              )}
              <h3 className="relative">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${id}-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center gap-5 rounded-[1.75rem] p-4 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/60 sm:p-5"
                >
                  <span
                    className={cn(
                      "grid size-11 shrink-0 place-items-center rounded-full font-mono text-sm font-semibold transition-colors",
                      isOpen ? "bg-foreground text-background" : "bg-primary text-primary-foreground"
                    )}
                  >
                    {n}
                  </span>
                  <span className="text-xl font-medium tracking-tight sm:text-2xl">{item.q}</span>
                </button>
              </h3>
              <div id={`${id}-${i}`} hidden={!isOpen} className="relative px-4 pb-5 sm:pl-[5.25rem]">
                <p className="max-w-lg rounded-2xl bg-background p-4 text-foreground">{item.a}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
