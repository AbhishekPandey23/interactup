import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

/** Four columns on desktop, two on phones; tiles come in three sizes (1x1, 2x1, 2x2). */
export function BentoGrid({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <ul
      className={cn(
        "grid grid-flow-dense grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:auto-rows-[14rem]",
        className
      )}
    >
      {children}
    </ul>
  );
}

const sizeClass = {
  small: "col-span-1 min-h-44",
  wide: "col-span-2 min-h-44",
  large: "col-span-2 lg:row-span-2 min-h-80",
};

const toneClass = {
  card: "bg-card text-foreground ring-1 ring-border",
  ink: "bg-foreground text-background",
  accent: "bg-accent text-accent-foreground",
  college: "bg-college-soft text-college-soft-foreground",
  muted: "bg-secondary text-foreground",
};

export function BentoTile({
  href,
  size = "small",
  tone = "card",
  index = 0,
  className,
  children,
  label,
}: {
  href: string;
  size?: keyof typeof sizeClass;
  tone?: keyof typeof toneClass;
  index?: number;
  className?: string;
  children: ReactNode;
  /** Accessible name for the whole tile */
  label: string;
}) {
  return (
    <Reveal as="li" delay={(index % 4) * 0.06} className={sizeClass[size]}>
      <Link
        href={href}
        aria-label={label}
        className={cn(
          "group relative flex h-full flex-col overflow-hidden rounded-3xl p-5 transition-shadow duration-300 outline-none hover:shadow-xl focus-visible:ring-3 focus-visible:ring-ring sm:p-6",
          toneClass[tone],
          className
        )}
      >
        <ArrowUpRight
          aria-hidden
          className="absolute top-4 right-4 z-10 size-5 opacity-60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
        />
        {children}
      </Link>
    </Reveal>
  );
}

export function TileText({ title, body, className }: { title: ReactNode; body?: string; className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <p className="font-heading text-xl leading-tight font-bold text-balance sm:text-2xl">{title}</p>
      {body && <p className="mt-1 text-sm text-pretty opacity-75">{body}</p>}
    </div>
  );
}
