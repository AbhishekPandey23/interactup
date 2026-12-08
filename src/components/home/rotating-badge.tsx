import { useId } from "react";
import { cn } from "@/lib/utils";

/** A round sticker with text running around its edge, turning slowly. */
export function RotatingBadge({ text, className }: { text: string; className?: string }) {
  const id = useId();
  return (
    <div aria-hidden className={cn("relative grid size-28 place-items-center rounded-full bg-foreground shadow-xl ring-4 ring-card", className)}>
      <svg viewBox="0 0 120 120" className="absolute inset-0 size-full animate-[spin_18s_linear_infinite] motion-reduce:animate-none">
        <defs>
          <path id={id} d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
        </defs>
        <text className="fill-background font-mono text-[0.6rem] font-semibold tracking-[0.18em] uppercase">
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      <svg viewBox="0 0 24 24" className="size-9 fill-primary">
        <path d="M12 1.5l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 8.7l7.1-.6z" />
      </svg>
    </div>
  );
}
