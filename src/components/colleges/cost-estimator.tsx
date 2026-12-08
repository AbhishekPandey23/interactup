"use client";

import { useId, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FilterChip } from "@/components/site/filter-chip";
import { cn } from "@/lib/utils";

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export function CostEstimator({ rate, dayOptions, minCohort }: { rate: number; dayOptions: number[]; minCohort: number }) {
  const id = useId();
  const [students, setStudents] = useState(minCohort);
  const [days, setDays] = useState(dayOptions[0]);
  const validStudents = Number.isFinite(students) && students >= minCohort;
  const perStudent = rate * days;
  const total = perStudent * (validStudents ? students : minCohort);

  return (
    <div className="grid gap-6 rounded-3xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-2">
      <div className="grid content-start gap-6">
        <div className="grid gap-1.5">
          <Label htmlFor={`${id}-students`}>Number of students</Label>
          <Input
            id={`${id}-students`}
            type="number"
            inputMode="numeric"
            min={minCohort}
            step={1}
            value={Number.isFinite(students) ? students : ""}
            onChange={(event) => setStudents(event.target.valueAsNumber)}
            aria-describedby={`${id}-students-hint`}
            aria-invalid={!validStudents}
            className="h-11 max-w-40 text-lg"
          />
          <p id={`${id}-students-hint`} className={cn("text-sm", validStudents ? "text-muted-foreground" : "text-destructive")}>
            Cohorts start at {minCohort} students.
          </p>
        </div>
        <fieldset>
          <legend className="text-sm font-medium">Programme length</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {dayOptions.map((option) => {
              const active = option === days;
              return (
                <FilterChip key={option} active={active} onClick={() => setDays(option)} className="h-11 px-5">
                  {option} days
                </FilterChip>
              );
            })}
          </div>
        </fieldset>
      </div>
      <div className="rounded-2xl bg-college-soft p-6 text-college-soft-foreground" aria-live="polite">
        <p className="text-sm">Starting price per student</p>
        <p className="font-heading text-3xl font-bold">{inr.format(perStudent)}</p>
        <p className="mt-5 text-sm">Estimated cohort total</p>
        <p className="font-heading text-4xl font-bold sm:text-5xl">{inr.format(total)}</p>
        <p className="mt-4 text-sm text-college-soft-foreground">
          {inr.format(rate)} per student per day, all inclusive. Final quotes depend on stay, custom workshops and extra industry visits.
        </p>
      </div>
    </div>
  );
}
