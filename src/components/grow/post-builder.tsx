"use client";

import { useId, useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { GrowContent } from "@/content/types";
import { cn } from "@/lib/utils";

const FALLBACK_WIN = "I hit a new soft-skills milestone this week!";

/** Fills a post template with the member's own win. The member reviews and copies it; nothing is posted for them. */
export function PostBuilder({ milestones }: { milestones: GrowContent["milestones"] }) {
  const id = useId();
  const [milestoneId, setMilestoneId] = useState(milestones[0].id);
  const [win, setWin] = useState("");
  const [copied, setCopied] = useState(false);
  const template = milestones.find((m) => m.id === milestoneId)?.template ?? "";
  const post = template.replace("{win}", win.trim() || FALLBACK_WIN);

  async function copy() {
    try {
      await navigator.clipboard.writeText(post);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="grid gap-6 rounded-3xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-2">
      <div className="grid content-start gap-6">
        <div>
          <p id={`${id}-milestone`} className="text-sm font-medium">
            What did you do?
          </p>
          <RadioGroup aria-labelledby={`${id}-milestone`} value={milestoneId} onValueChange={(v) => setMilestoneId(String(v))} className="mt-2 gap-2">
            {milestones.map((milestone) => (
              <label
                key={milestone.id}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm transition-colors hover:bg-muted",
                  milestone.id === milestoneId ? "border-primary bg-accent/50" : "border-border"
                )}
              >
                <RadioGroupItem value={milestone.id} />
                {milestone.label}
              </label>
            ))}
          </RadioGroup>
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor={`${id}-win`}>Your win in one sentence</Label>
          <Input
            id={`${id}-win`}
            value={win}
            onChange={(event) => setWin(event.target.value)}
            placeholder="I spoke for two minutes without notes for the first time"
            maxLength={200}
            className="h-11"
          />
        </div>
      </div>
      <div className="flex flex-col">
        <p className="text-sm font-medium">Your post</p>
        <div className="mt-2 flex-1 rounded-2xl bg-muted p-4 text-sm whitespace-pre-line" aria-live="polite">
          {post}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Button size="lg" className="h-11 rounded-full px-5" onClick={copy}>
            {copied ? <Check data-icon="inline-start" aria-hidden /> : <Copy data-icon="inline-start" aria-hidden />}
            {copied ? "Copied" : "Copy post"}
          </Button>
          <a
            href="https://www.linkedin.com/feed/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-primary hover:underline"
          >
            Open LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Edit it to sound like you before you post.</p>
      </div>
    </div>
  );
}
