import { cn } from "@/lib/utils";

/**
 * Two rows of mono chips sliding in opposite directions, like a ticker. The list is written out twice per row
 * so the loop has no gap; screen readers get the plain list once instead.
 */
export function Marquee({ items, label }: { items: string[]; label: string }) {
  const half = Math.ceil(items.length / 2);
  const rows = [items.slice(0, half), items.slice(half)];
  return (
    <div className="relative">
      <p className="sr-only">
        {label}: {items.join(", ")}
      </p>
      <div aria-hidden className="grid gap-3 overflow-hidden mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        {rows.map((row, r) => (
          <div key={r} className={cn("flex w-max gap-3 hover:[animation-play-state:paused]", r === 0 ? "animate-marquee" : "animate-marquee-reverse")}>
            {[...row, ...row].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className={cn(
                  "label-mono rounded-full px-4 py-2.5 whitespace-nowrap",
                  i % 3 === 0 ? "bg-foreground text-background" : i % 3 === 1 ? "bg-card ring-1 ring-border" : "bg-accent text-accent-foreground"
                )}
              >
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
