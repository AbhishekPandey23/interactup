"use client";

import { useId, useRef, useState } from "react";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { FilterChip } from "@/components/site/filter-chip";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const MAX_DAYS = 7;

type Option = { title: string; days: string; body: string; upTo: number };

/**
 * Plan a cohort in one place: pick the length on a 7-day track, set the number of students,
 * and the total counts up to the new price. From ₹3,000 per student per day, all inclusive.
 */
export function CohortPlanner({ rate, options, minCohort }: { rate: number; options: Option[]; minCohort: number }) {
  const id = useId();
  const [option, setOption] = useState(options[0]);
  const [students, setStudents] = useState(minCohort);
  const totalRef = useRef<HTMLSpanElement>(null);
  const shown = useRef(rate * options[0].upTo * minCohort);

  const valid = Number.isFinite(students) && students >= minCohort;
  const perStudent = rate * option.upTo;
  const total = perStudent * (valid ? students : minCohort);

  // Count the total up or down to its new value.
  useGSAP(
    () => {
      const el = totalRef.current;
      if (!el) return;
      if (prefersReducedMotion()) {
        el.textContent = inr.format(total);
        shown.current = total;
        return;
      }
      const counter = { v: shown.current };
      gsap.to(counter, {
        v: total,
        duration: 0.8,
        ease: "iu.out",
        onUpdate: () => {
          el.textContent = inr.format(Math.round(counter.v));
        },
        onComplete: () => {
          shown.current = total;
        },
      });
    },
    { dependencies: [total] }
  );

  const step = (delta: number) => setStudents((s) => Math.max(minCohort, (Number.isFinite(s) ? s : minCohort) + delta));

  return (
    <div className="grid overflow-hidden rounded-[2rem] bg-card ring-1 ring-border lg:grid-cols-[1.25fr_1fr]">
      <div className="grid content-start gap-8 p-6 sm:p-8">
        <fieldset>
          <legend className="label-mono text-muted-foreground">Programme length</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {options.map((o) => (
              <FilterChip key={o.upTo} active={o.upTo === option.upTo} onClick={() => setOption(o)} className="h-11 px-5">
                {o.days}
              </FilterChip>
            ))}
          </div>
          {/* The 7-day track: filled up to the chosen length */}
          <ol aria-hidden className="mt-6 grid grid-cols-7 gap-1.5">
            {Array.from({ length: MAX_DAYS }, (_, i) => {
              const day = i + 1;
              const on = day <= option.upTo;
              const tone = day <= 2 ? "bg-primary text-primary-foreground" : day <= 4 ? "bg-violet text-violet-foreground" : "bg-foreground text-background";
              return (
                <li key={day} className="grid gap-1.5">
                  <span className={cn("h-12 rounded-lg transition-[background-color,transform] duration-500", on ? cn(tone, "scale-y-100") : "scale-y-75 bg-muted")} style={{ transitionDelay: `${i * 40}ms` }} />
                  <span className={cn("label-mono text-center", on ? "text-foreground" : "text-muted-foreground")}>D{day}</span>
                </li>
              );
            })}
          </ol>
          <p className="mt-4 text-pretty" aria-live="polite">
            <span className="font-semibold">{option.title}.</span> <span className="text-muted-foreground">{option.body}</span>
          </p>
        </fieldset>

        <div>
          <label htmlFor={`${id}-students`} className="label-mono text-muted-foreground">
            Number of students
          </label>
          <div className="mt-3 flex items-center gap-2">
            <Button variant="outline" size="icon-lg" className="size-11 rounded-full" onClick={() => step(-5)} aria-label="Five fewer students" disabled={students <= minCohort}>
              <Minus />
            </Button>
            <Input
              id={`${id}-students`}
              type="number"
              inputMode="numeric"
              min={minCohort}
              value={Number.isFinite(students) ? students : ""}
              onChange={(event) => setStudents(event.target.valueAsNumber)}
              aria-invalid={!valid}
              aria-describedby={`${id}-hint`}
              className="h-11 w-24 rounded-xl bg-background text-center font-heading text-2xl font-semibold md:text-2xl"
            />
            <Button variant="outline" size="icon-lg" className="size-11 rounded-full" onClick={() => step(5)} aria-label="Five more students">
              <Plus />
            </Button>
          </div>
          <p id={`${id}-hint`} className={cn("mt-2 text-sm", valid ? "text-muted-foreground" : "text-destructive")}>
            Cohorts start at {minCohort} students.
          </p>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-8 bg-foreground p-6 text-background sm:p-8">
        <div>
          <p className="label-mono text-background/70">Estimated cohort total</p>
          <p className="mt-2 font-heading text-5xl leading-none font-semibold tracking-[-0.04em] sm:text-6xl" aria-live="polite">
            <span ref={totalRef}>{inr.format(total)}</span>
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-background/10 p-3">
              <dt className="text-background/70">Per student</dt>
              <dd className="font-heading text-xl font-semibold">{inr.format(perStudent)}</dd>
            </div>
            <div className="rounded-xl bg-background/10 p-3">
              <dt className="text-background/70">Per student per day</dt>
              <dd className="font-heading text-xl font-semibold">{inr.format(rate)}</dd>
            </div>
          </dl>
        </div>
        <div>
          <p className="text-sm text-background/70">All inclusive: stay, meals, workshops, sightseeing and materials. Final quotes depend on stay and extra visits.</p>
          <a href="#proposal" className={cn(buttonVariants({ size: "lg" }), "mt-4 h-12 rounded-full px-6 text-base")}>
            Get this as a proposal <ArrowRight aria-hidden />
          </a>
        </div>
      </div>
    </div>
  );
}
