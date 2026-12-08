"use client";

import { useState } from "react";
import { RotateCcw, ThumbsDown, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { StreakLevel } from "@/content/types";
import { cn } from "@/lib/utils";

const tierStyle: Record<StreakLevel["tier"], string> = {
  bronze: "bg-bronze-soft text-foreground",
  silver: "bg-silver-soft text-foreground",
  gold: "bg-gold-soft text-foreground",
};

/** Try the ladder rules: a win promotes you (or reclaims your rank after a loss), a loss only resets the streak. */
export function StreakSimulator({ levels }: { levels: StreakLevel[] }) {
  const [level, setLevel] = useState(-1);
  const [streak, setStreak] = useState(0);
  const [message, setMessage] = useState("Win or lose a match to see how the ladder works.");

  function win() {
    if (streak === 0 && level >= 0) {
      setStreak(1);
      setMessage(`Rank reclaimed. You defended ${levels[level].name}. Win again to move up.`);
      return;
    }
    const next = Math.min(level + 1, levels.length - 1);
    setStreak((s) => s + 1);
    setLevel(next);
    setMessage(next === level ? `Still at the top: ${levels[next].name}. Streak ${streak + 1}.` : `Promoted to ${levels[next].name}.`);
  }

  function lose() {
    setStreak(0);
    setMessage(level >= 0 ? `Streak reset, but you keep ${levels[level].name}. Your next win reclaims it.` : "No problem. You are still a Newcomer, and nothing is lost.");
  }

  function reset() {
    setLevel(-1);
    setStreak(0);
    setMessage("Win or lose a match to see how the ladder works.");
  }

  return (
    <div className="grid overflow-hidden rounded-[2rem] bg-card ring-1 ring-border lg:grid-cols-[1fr_1.3fr]">
      <div className="flex flex-col bg-foreground p-6 text-background sm:p-8">
        <dl className="grid grid-cols-2 gap-3">
          <div className="flex flex-col rounded-2xl bg-background/10 p-4">
            <dt className="label-mono text-background/60">Level</dt>
            <dd className="order-first font-heading text-2xl font-semibold tracking-tight">{level >= 0 ? levels[level].name : "Newcomer"}</dd>
          </div>
          <div className="flex flex-col rounded-2xl bg-background/10 p-4">
            <dt className="label-mono text-background/60">Win streak</dt>
            <dd className="order-first font-heading text-2xl font-semibold tabular-nums">{streak}</dd>
          </div>
        </dl>
        <p className="mt-5 min-h-12 text-background/85" aria-live="polite">
          {message}
        </p>
        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          <Button size="lg" className="h-11 rounded-full px-5" onClick={win}>
            <Trophy aria-hidden /> Win a match
          </Button>
          <Button variant="outline" size="lg" className="h-11 rounded-full border-background/30 bg-transparent px-5 text-background hover:bg-background/10" onClick={lose}>
            <ThumbsDown aria-hidden /> Lose a match
          </Button>
          <Button variant="ghost" size="lg" className="h-11 rounded-full px-4 text-background hover:bg-background/10" onClick={reset}>
            <RotateCcw aria-hidden /> Reset
          </Button>
        </div>
      </div>
      {/* The ladder as a staircase: each level a step higher than the last */}
      <ol className="grid grid-cols-6 items-end gap-2 p-6 sm:p-8" aria-label="Certificate levels, lowest first">
        {levels.map((item, index) => {
          const reached = index <= level;
          const current = index === level;
          return (
            <li key={item.name} aria-current={current ? "step" : undefined} className="flex flex-col items-center gap-2">
              <span className={cn("label-mono rounded-md bg-primary px-1.5 py-0.5 text-primary-foreground transition-opacity", current ? "opacity-100" : "opacity-0")} aria-hidden>
                You
              </span>
              <span
                className={cn(
                  "w-full rounded-xl transition-[background-color,box-shadow] duration-500",
                  reached ? tierStyle[item.tier] : "bg-muted",
                  current && "ring-2 ring-foreground"
                )}
                style={{ height: `${4 + index * 2.2}rem` }}
              />
              <span className={cn("label-mono text-center", reached ? "text-foreground" : "text-muted-foreground")}>{item.name}</span>
              <span className="sr-only">{item.badge}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
