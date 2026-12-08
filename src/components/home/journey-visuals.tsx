import Image from "next/image";
import { Award, Check, FileText, Mic, Users } from "lucide-react";
import type { JourneyChapter } from "@/content/types";
import { cn } from "@/lib/utils";

// One small, real-looking piece of InteractUp per chapter. Decorative: the chapter text says the same thing.

const panel =
  "rounded-3xl bg-card/80 ring-1 ring-background/70 shadow-[0_24px_60px_-28px_color-mix(in_oklch,var(--foreground)_40%,transparent)] backdrop-blur-md";

function Join() {
  return (
    <div className={cn(panel, "w-full max-w-sm overflow-hidden")}>
      <div className="flex items-center gap-3 bg-brand px-4 py-3 text-background">
        <span className="grid size-9 place-items-center rounded-full bg-background/20">
          <Users className="size-4" />
        </span>
        <span>
          <span className="block text-sm font-semibold">InteractUp Community</span>
          <span className="block text-xs opacity-80">5,000+ members</span>
        </span>
      </div>
      <div className="grid gap-2 bg-secondary/60 p-4 text-sm">
        <p className="max-w-[80%] rounded-2xl rounded-tl-sm bg-card px-3 py-2 shadow-sm">This weekend&apos;s debate topic is out.</p>
        <p className="max-w-[80%] rounded-2xl rounded-tl-sm bg-card px-3 py-2 shadow-sm">Bangalore meetup: invites open.</p>
        <p className="ml-auto max-w-[70%] rounded-2xl rounded-tr-sm bg-brand-soft px-3 py-2 text-brand-soft-foreground shadow-sm">Count me in!</p>
      </div>
    </div>
  );
}

function Speak() {
  return (
    <div className={cn(panel, "w-full max-w-sm p-6")}>
      <div className="flex items-center gap-4">
        <span className="grid size-20 shrink-0 place-items-center rounded-full bg-primary font-heading text-3xl font-bold text-primary-foreground">
          30
        </span>
        <div className="flex h-12 flex-1 items-center justify-between">
          {[0.4, 0.8, 0.55, 1, 0.65, 0.9, 0.45, 0.75, 0.5, 0.85, 0.4, 0.7, 0.95, 0.5].map((h, i) => (
            <span
              key={i}
              className="w-1 animate-voice-wave rounded-full bg-primary motion-reduce:animate-none"
              style={{ height: `${h * 100}%`, animationDelay: `${(i % 7) * 0.12}s` }}
            />
          ))}
        </div>
      </div>
      <p className="mt-5 text-xs text-muted-foreground">Your topic</p>
      <p className="font-heading text-lg leading-snug font-semibold">Is it better to be early or to be perfect?</p>
      <div className="mt-4 flex gap-2 text-sm">
        <span className="rounded-full bg-accent px-3 py-1 font-semibold text-accent-foreground">
          <Mic className="mr-1 inline size-3.5" />4 per batch
        </span>
        <span className="rounded-full bg-secondary px-3 py-1 font-medium">Mon, Wed, Fri</span>
      </div>
    </div>
  );
}

function Circle() {
  return (
    <div className={cn(panel, "relative grid aspect-square w-full max-w-sm place-items-center p-6")}>
      <div className="relative size-[70%]">
        {Array.from({ length: 11 }).map((_, i) => {
          const angle = (i / 11) * Math.PI * 2;
          const colors = ["bg-[var(--path-student)]", "bg-[var(--path-college)]", "bg-[var(--path-brand)]", "bg-[var(--path-founder)]"];
          return (
            <span
              key={i}
              className={cn("absolute size-[16%] -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ring-card", colors[i % 4])}
              style={{ left: `${50 + Math.cos(angle) * 45}%`, top: `${50 + Math.sin(angle) * 45}%` }}
            />
          );
        })}
        <span className="absolute top-1/2 left-1/2 grid size-[34%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-dashed border-primary bg-card text-sm font-bold text-primary">
          you
        </span>
      </div>
      <p className="absolute bottom-5 rounded-full bg-secondary px-3 py-1 text-xs font-semibold">Connect Circle · 10 to 12 peers</p>
    </div>
  );
}

function Win() {
  return (
    <div className="relative w-full max-w-sm">
      <div className={cn(panel, "w-[72%] -rotate-3 overflow-hidden p-1.5")}>
        <Image src="/images/gallery/speaking_battle_intense.png" alt="" width={477} height={703} sizes="18rem" className="h-auto w-full rounded-2xl" />
      </div>
      <div className={cn(panel, "absolute right-0 bottom-6 w-[58%] p-4")}>
        <p className="flex items-center gap-2 text-sm font-semibold">
          <Award className="size-4 text-primary" /> Winner
        </p>
        <div className="mt-3 grid gap-1.5">
          {[
            { name: "Silver 2", tone: "bg-silver-soft", on: true },
            { name: "Bronze 1", tone: "bg-bronze-soft", on: true },
            { name: "Bronze 2", tone: "bg-bronze-soft", on: true },
          ].map((level, i) => (
            <span key={level.name} className={cn("rounded-lg px-2.5 py-1 text-xs font-semibold", level.tone, i === 0 && "ring-2 ring-foreground")}>
              {level.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Lead() {
  const docs = ["Offer letter", "Certificate of tenure", "Letter of recommendation"];
  return (
    <div className="relative h-80 w-full max-w-sm">
      {docs.map((doc, i) => (
        <div
          key={doc}
          className={cn(panel, "absolute left-1/2 w-[78%] -translate-x-1/2 p-5")}
          style={{ top: `${i * 22}%`, rotate: `${(i - 1) * 3}deg`, zIndex: i }}
        >
          <p className="flex items-center gap-2 text-sm font-semibold">
            <FileText className="size-4 text-college" /> {doc}
          </p>
          <div className="mt-3 grid gap-1.5" aria-hidden>
            <span className="h-1.5 w-full rounded-full bg-secondary" />
            <span className="h-1.5 w-4/5 rounded-full bg-secondary" />
          </div>
          <p className="mt-3 flex items-center gap-1 text-xs font-medium text-success">
            <Check className="size-3.5" /> National Core Committee
          </p>
        </div>
      ))}
    </div>
  );
}

export function JourneyVisual({ id }: { id: JourneyChapter["id"] }) {
  switch (id) {
    case "join":
      return <Join />;
    case "speak":
      return <Speak />;
    case "circle":
      return <Circle />;
    case "win":
      return <Win />;
    case "lead":
      return <Lead />;
  }
}
