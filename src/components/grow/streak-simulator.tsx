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
    <div className="grid gap-6 rounded-3xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-[1fr_1.2fr]">
      <div>
        <h3 className="text-xl font-bold">Try the ladder</h3>
        <dl className="mt-4 grid grid-cols-2 gap-3">
          <div className="flex flex-col rounded-2xl bg-muted p-4">
            <dt className="text-sm text-muted-foreground">Level</dt>
            <dd className="order-first text-xl font-bold">{level >= 0 ? levels[level].name : "Newcomer"}</dd>
          </div>
          <div className="flex flex-col rounded-2xl bg-muted p-4">
            <dt className="text-sm text-muted-foreground">Win streak</dt>
            <dd className="order-first text-xl font-bold tabular-nums">{streak}</dd>
          </div>
        </dl>
        <p className="mt-4 min-h-12 text-sm" aria-live="polite">
          {message}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button size="lg" className="h-11 rounded-full px-5" onClick={win}>
            <Trophy data-icon="inline-start" aria-hidden /> Win a match
          </Button>
          <Button variant="outline" size="lg" className="h-11 rounded-full px-5" onClick={lose}>
            <ThumbsDown data-icon="inline-start" aria-hidden /> Lose a match
          </Button>
          <Button variant="ghost" size="lg" className="h-11 rounded-full px-4" onClick={reset}>
            <RotateCcw data-icon="inline-start" aria-hidden /> Reset
          </Button>
        </div>
      </div>
      <ol className="grid content-start gap-2" aria-label="Certificate levels, highest last">
        {levels.map((item, index) => {
          const reached = index <= level;
          const current = index === level;
          return (
            <li
              key={item.name}
              aria-current={current ? "step" : undefined}
              className={cn(
                "flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm transition-colors",
                reached ? tierStyle[item.tier] : "bg-muted text-muted-foreground",
                current && "ring-2 ring-foreground"
              )}
            >
              <span className="font-semibold">{item.name}</span>
              <span>{item.badge}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
