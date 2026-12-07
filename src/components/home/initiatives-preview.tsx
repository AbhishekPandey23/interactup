import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Initiative } from "@/content/types";

export const categoryLabel: Record<Initiative["category"], string> = {
  speaking: "Public speaking",
  wellness: "Wellness",
  career: "Career",
  startup: "Startup",
  creative: "Creative",
  community: "Community",
};

export function InitiativeCard({ item }: { item: Initiative }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between gap-2">
        <Badge variant="secondary">{categoryLabel[item.category]}</Badge>
        <span className="text-xs text-muted-foreground">{item.cost}</span>
      </div>
      <h3 className="mt-4 text-lg font-semibold">{item.name}</h3>
      <p className="mt-1 flex-1 text-sm text-muted-foreground">{item.summary}</p>
      <p className="mt-4 text-xs text-muted-foreground">{item.format}</p>
      <a
        href={item.applyUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
      >
        Apply <ArrowRight className="size-4" />
      </a>
    </article>
  );
}

export function InitiativesPreview({ items }: { items: Initiative[] }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold sm:text-4xl">Pick an initiative</h2>
          <p className="mt-2 text-muted-foreground">Speaking, wellness, career and startup circles. Join in two taps.</p>
        </div>
        <Link href="/initiatives" className="hidden text-sm font-semibold text-primary hover:underline sm:block">
          See all {items.length}
        </Link>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.slice(0, 6).map((item) => (
          <InitiativeCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
