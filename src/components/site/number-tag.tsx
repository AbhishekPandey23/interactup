import { cn } from "@/lib/utils";

/** A coral tag with a two-digit number, tilted a little, like the tags on the home page dial. */
export function NumberTag({ n, className, tilt = true }: { n: number; className?: string; tilt?: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-grid h-9 min-w-11 place-items-center rounded-lg bg-primary px-2 font-mono text-sm font-bold text-primary-foreground shadow-sm",
        tilt && (n % 2 === 0 ? "rotate-3" : "-rotate-3"),
        className
      )}
    >
      {String(n).padStart(2, "0")}
    </span>
  );
}

/** A black mono tag, e.g. "Chapter 02" or "01", with an optional label after it. */
export function ChapterLabel({ tag, label, className }: { tag: string; label?: string; className?: string }) {
  return (
    <p className={cn("label-mono flex items-center gap-2 text-muted-foreground", className)}>
      <span className="rounded-md bg-foreground px-2 py-1 text-background">{tag}</span>
      {label}
    </p>
  );
}
