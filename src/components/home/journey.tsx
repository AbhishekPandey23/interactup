"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import type { JourneyChapter } from "@/content/types";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { Doodles } from "@/components/site/doodles";
import { DialFace, DialNeedle } from "./dial";
import { JourneyVisual } from "./journey-visuals";

const pad = (n: number) => String(n + 1).padStart(2, "0");

// The dial on the left: centre on the left edge, numbered tags outside the rim, needle pointing right.
const CX = 0;
const CY = 500;
const R = 430;
const STEP = 24;

function ChapterTag({ index, label }: { index: number; label: string }) {
  return (
    <p className="label-mono flex items-center gap-2 text-muted-foreground">
      <span className="rounded-md bg-foreground px-2 py-1 text-background">Chapter {pad(index)}</span>
      {label}
    </p>
  );
}

/** Phones, reduced motion and no-JS: the chapters simply stack. */
function StackedJourney({ chapters }: { chapters: JourneyChapter[] }) {
  return (
    <ol className="mt-10 grid gap-14">
      {chapters.map((chapter, i) => (
        <li key={chapter.id} className="grid items-center gap-6 md:grid-cols-2">
          <div>
            <ChapterTag index={i} label={chapter.short} />
            <h3 className="mt-4 text-5xl leading-[0.95] tracking-[-0.045em]">{chapter.title}</h3>
            <p className="mt-3 max-w-md text-muted-foreground">{chapter.body}</p>
            <Link href={chapter.cta.href} className="mt-4 inline-flex items-center gap-1 font-semibold text-primary hover:underline">
              {chapter.cta.label} <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <div aria-hidden className="flex justify-center">
            <JourneyVisual id={chapter.id} />
          </div>
        </li>
      ))}
    </ol>
  );
}

/**
 * Desktop: the section pins and the visitor scrolls through five chapters. A dial on the left turns
 * one notch per chapter (GSAP ScrollTrigger pin, scrub and snap), the chapter text changes on the right,
 * and a step rail with "Up next" sits underneath.
 */
export function Journey({ title, lead, chapters }: { title: string; lead: string; chapters: JourneyChapter[] }) {
  const pinRef = useRef<HTMLDivElement>(null);
  const dialRef = useRef<SVGSVGElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const n = chapters.length;

  // Decide after hydration whether this screen gets the pinned story; the server HTML is the stacked list.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const update = () => setPinned(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useGSAP(
    () => {
      if (!pinned || !pinRef.current) return;
      const rotor = dialRef.current?.querySelector("[data-dial-rotor]");
      let last = 0;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight * (n - 1) * 0.75}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          // One chapter per snap; no inertia, so a fast flick never skips chapters.
          snap: { snapTo: 1 / (n - 1), inertia: false, duration: { min: 0.25, max: 0.6 }, delay: 0.08, ease: "iu.inOut" },
          onUpdate(self) {
            if (barRef.current) gsap.set(barRef.current, { scaleX: self.progress });
            const index = Math.round(self.progress * (n - 1));
            if (index !== last) {
              last = index;
              setActive(index);
            }
          },
        },
      });
      if (rotor) {
        tl.fromTo(rotor, { rotation: 0, svgOrigin: `${CX} ${CY}` }, { rotation: -(n - 1) * STEP, svgOrigin: `${CX} ${CY}`, ease: "none" });
      }
      triggerRef.current = tl.scrollTrigger ?? null;
      // Everything below moved down by the pin's spacer: recalculate their positions.
      ScrollTrigger.refresh();
      return () => {
        triggerRef.current = null;
      };
    },
    { dependencies: [pinned, n], revertOnUpdate: true }
  );

  function goTo(index: number) {
    const st = triggerRef.current;
    if (!st) return;
    window.scrollTo({ top: st.start + ((st.end - st.start) * index) / (n - 1), behavior: "smooth" });
  }

  const next = chapters[active + 1];

  return (
    <section id="journey" className="relative isolate scroll-mt-16">
      {!pinned ? (
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeader title={title} lead={lead} />
          <StackedJourney chapters={chapters} />
        </div>
      ) : (
        <div ref={pinRef} className="relative h-svh overflow-hidden">
          {/* The dial, cut by the left edge of the screen */}
          <svg ref={dialRef} viewBox="0 0 600 1000" aria-hidden className="absolute top-0 left-0 h-full w-auto overflow-visible">
            <DialFace
              labels={chapters.map((c) => c.short)}
              cx={CX}
              cy={CY}
              r={R}
              startAngle={90}
              step={STEP}
              span={60}
              tagged
            />
            <DialNeedle x1={0} y1={CY} x2={R} y2={CY} dot={[R, CY]} />
          </svg>

          <Doodles
            items={[
              { kind: "plane", tone: "violet", className: "left-[12%] top-[22%]" },
              { kind: "plane", tone: "primary", flip: true, className: "right-[10%] top-[58%]" },
            ]}
          />

          {/* The chapter's picture, inside the dial */}
          <div aria-hidden className="absolute top-1/2 left-[2vw] w-[min(40vh,28vw)] -translate-y-1/2">
            {chapters.map((chapter, i) => (
              <div
                key={chapter.id}
                className={cn(
                  "transition-[opacity,scale,rotate] duration-700 ease-[cubic-bezier(0.12,0.6,0.2,1.12)]",
                  i === 0 ? "relative" : "absolute inset-0",
                  "flex items-center justify-center",
                  i === active ? "scale-100 rotate-0 opacity-100" : "pointer-events-none scale-90 opacity-0",
                  i < active && "-rotate-6",
                  i > active && "rotate-6"
                )}
              >
                <div className="w-full origin-center scale-90">
                  <JourneyVisual id={chapter.id} />
                </div>
              </div>
            ))}
          </div>

          {/* Chapter text */}
          <div className="absolute inset-y-0 right-0 left-[46%] flex flex-col justify-center pr-[6vw]">
            <p className="label-mono mb-auto pt-24 text-muted-foreground">{title}</p>
            <div className="relative h-80">
              {chapters.map((chapter, i) => (
                <div
                  key={chapter.id}
                  aria-hidden={i !== active}
                  className={cn(
                    "absolute inset-0 flex flex-col justify-center transition-[opacity,translate,filter] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    i === active
                      ? "translate-y-0 opacity-100"
                      : cn("pointer-events-none opacity-0 blur-sm", i < active ? "-translate-y-8" : "translate-y-8")
                  )}
                >
                  <ChapterTag index={i} label={chapter.short} />
                  <h3 className="relative mt-5 text-6xl leading-[0.95] tracking-[-0.05em] text-balance xl:text-7xl">
                    <span aria-hidden className="absolute top-[0.45em] -left-7 size-3.5 rounded-full bg-violet" />
                    {chapter.title}
                  </h3>
                  <p className="mt-5 max-w-lg text-lg text-muted-foreground">{chapter.body}</p>
                  <Link
                    href={chapter.cta.href}
                    tabIndex={i === active ? 0 : -1}
                    className="mt-6 inline-flex w-fit items-center gap-1 font-semibold text-primary hover:underline"
                  >
                    {chapter.cta.label} <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </div>
              ))}
            </div>

            {/* Step rail */}
            <nav aria-label="Journey chapters" className="mt-auto flex items-center gap-4 pb-10">
              <ol className="flex items-center">
                {chapters.map((chapter, i) => (
                  <li key={chapter.id} className="flex items-center">
                    <Button
                      variant="outline"
                      onClick={() => goTo(i)}
                      aria-current={i === active ? "step" : undefined}
                      aria-label={`Chapter ${i + 1}: ${chapter.short}`}
                      className={cn(
                        "h-8 min-w-9 rounded-md px-2 font-mono text-xs font-semibold",
                        i === active
                          ? "border-primary bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
                          : i < active
                            ? "border-foreground bg-foreground text-background hover:bg-foreground hover:text-background"
                            : "bg-transparent text-muted-foreground"
                      )}
                    >
                      {pad(i)}
                    </Button>
                    {i < n - 1 && <span className={cn("h-px w-5", i < active ? "bg-foreground" : "bg-border")} />}
                  </li>
                ))}
              </ol>
              <p className="label-mono text-muted-foreground" aria-live="polite">
                {next ? (
                  <>
                    Up next <span aria-hidden>→</span> <span className="font-semibold text-foreground">{next.short}</span>
                  </>
                ) : (
                  <>
                    The end <span aria-hidden>→</span> <span className="font-semibold text-foreground">Join free</span>
                  </>
                )}
              </p>
              <span className="ml-auto h-1 w-32 overflow-hidden rounded-full bg-border">
                <span ref={barRef} className="block h-full origin-left scale-x-0 rounded-full bg-primary" />
              </span>
            </nav>
          </div>
        </div>
      )}
    </section>
  );
}
