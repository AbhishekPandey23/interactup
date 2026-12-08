"use client";

import { useRef, useState } from "react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * A long page's chapter rail, fixed at the bottom on large screens: numbered steps for each section,
 * the current one in coral, "Up next" and a progress bar. Appears once the visitor scrolls past the intro.
 */
export function SectionRail({ sections }: { sections: { id: string; label: string }[] }) {
  const ref = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(-1);

  useGSAP(
    () => {
      const first = document.getElementById(sections[0].id);
      const last = document.getElementById(sections[sections.length - 1].id);
      if (!first || !last) return;
      sections.forEach((section, i) => {
        const el = document.getElementById(section.id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => {
            if (self.isActive) setActive(i);
          },
        });
      });
      ScrollTrigger.create({
        trigger: first,
        start: "top 55%",
        endTrigger: last,
        end: "bottom 55%",
        onUpdate: (self) => {
          if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`;
        },
        onLeaveBack: () => setActive(-1),
      });
    },
    { scope: ref }
  );

  const next = sections[active + 1];

  return (
    <nav
      ref={ref}
      aria-label="Sections on this page"
      className={cn(
        "fixed bottom-4 left-1/2 z-30 hidden -translate-x-1/2 items-center gap-3 rounded-2xl bg-foreground px-3 py-2 text-background shadow-2xl transition-[opacity,translate] duration-500 lg:flex",
        active < 0 ? "pointer-events-none translate-y-6 opacity-0" : "translate-y-0 opacity-100"
      )}
    >
      <ol className="flex items-center">
        {sections.map((section, i) => (
          <li key={section.id} className="flex items-center">
            <a
              href={`#${section.id}`}
              aria-current={i === active ? "location" : undefined}
              title={section.label}
              className={cn(
                "grid h-7 min-w-8 place-items-center rounded-md px-1.5 font-mono text-[0.7rem] font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary",
                i === active ? "bg-primary text-primary-foreground" : i < active ? "bg-background text-foreground" : "text-background/60 ring-1 ring-background/25 hover:text-background"
              )}
            >
              {String(i + 1).padStart(2, "0")}
              <span className="sr-only"> {section.label}</span>
            </a>
            {i < sections.length - 1 && <span className={cn("h-px w-2.5", i < active ? "bg-background" : "bg-background/25")} />}
          </li>
        ))}
      </ol>
      <p className="label-mono w-52 truncate text-background/70" aria-live="polite">
        {active >= 0 && (
          <>
            <span className="text-background">{sections[active].label}</span>
            {next && <> · next {next.label}</>}
          </>
        )}
      </p>
      <span className="h-1 w-16 overflow-hidden rounded-full bg-background/20">
        <span ref={barRef} className="block h-full origin-left scale-x-0 rounded-full bg-primary" />
      </span>
    </nav>
  );
}
