import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { InteractiveTile } from "@/components/motion/interactive-tile";
import { cn } from "@/lib/utils";

export { BentoGrid } from "./bento-grid";

const sizeClass = {
  small: "col-span-1 min-h-44",
  wide: "col-span-2 min-h-44",
  large: "col-span-2 lg:row-span-2 min-h-80",
  tall: "col-span-1 lg:row-span-2 min-h-44",
};

// Glass tones: translucent fills over the section's colour glow, with a hairline light edge.
const toneClass = {
  glass: "bg-card/55 text-foreground ring-1 ring-background/70 shadow-[inset_0_1px_0_0_color-mix(in_oklch,var(--background)_70%,transparent),0_20px_40px_-24px_color-mix(in_oklch,var(--foreground)_25%,transparent)] backdrop-blur-md lg:backdrop-blur-xl",
  ink: "bg-foreground/92 text-background ring-1 ring-foreground shadow-[0_20px_40px_-20px_color-mix(in_oklch,var(--foreground)_50%,transparent)] backdrop-blur-md",
  accent: "bg-accent/75 text-accent-foreground ring-1 ring-background/60 backdrop-blur-md lg:backdrop-blur-xl",
  college: "bg-college-soft/75 text-college-soft-foreground ring-1 ring-background/60 backdrop-blur-md lg:backdrop-blur-xl",
  muted: "bg-secondary/65 text-foreground ring-1 ring-background/60 backdrop-blur-md lg:backdrop-blur-xl",
  solid: "",
};

export function BentoTile({
  href,
  size = "small",
  tone = "glass",
  className,
  children,
  label,
}: {
  /** Leave out for a tile that is not a link */
  href?: string;
  size?: keyof typeof sizeClass;
  tone?: keyof typeof toneClass;
  className?: string;
  children: ReactNode;
  /** Accessible name for a linked tile */
  label?: string;
}) {
  return (
    <li data-bento-item className={sizeClass[size]}>
      <InteractiveTile
        href={href}
        label={label}
        glare={tone === "ink" ? "dark" : "light"}
        className={cn(
          "p-5 transition-shadow duration-300 outline-none sm:p-6",
          href && "hover:shadow-2xl focus-visible:ring-3 focus-visible:ring-ring",
          toneClass[tone],
          className
        )}
      >
        {href && (
          <ArrowUpRight
            aria-hidden
            className="absolute top-4 right-4 z-10 size-5 opacity-60 transition-transform duration-300 group-hover/tile:translate-x-0.5 group-hover/tile:-translate-y-0.5 group-hover/tile:opacity-100"
          />
        )}
        {children}
      </InteractiveTile>
    </li>
  );
}

export function TileText({ title, body, className }: { title: ReactNode; body?: string; className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <p className="font-heading text-xl leading-tight font-bold text-balance sm:text-2xl">{title}</p>
      {body && <p className="mt-1 text-sm text-pretty opacity-80">{body}</p>}
    </div>
  );
}

/** Soft colour fields behind a bento section, so the glass tiles have something to blur. */
export function GlowBackdrop({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}>
      <div className="absolute top-[8%] -left-[10%] size-128 rounded-full bg-[var(--path-student)] opacity-20 blur-[5.625rem]" />
      <div className="absolute top-[30%] -right-[12%] size-112 rounded-full bg-[var(--path-college)] opacity-15 blur-[5.625rem]" />
      <div className="absolute bottom-[5%] left-[25%] size-104 rounded-full bg-[var(--path-brand)] opacity-15 blur-[5.625rem]" />
      <div className="absolute bottom-[25%] right-[20%] size-80 rounded-full bg-[var(--path-founder)] opacity-15 blur-[5.625rem]" />
    </div>
  );
}
