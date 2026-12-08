import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SmartLink } from "@/components/site/smart-link";
import type { Initiative } from "@/content/types";
import { categoryLabel } from "@/lib/content";
import { cn } from "@/lib/utils";

export function CostBadge({ item }: { item: Initiative }) {
  return (
    <span
      className={cn(
        "rounded-full px-2 py-0.5 text-xs font-medium",
        item.cost === "Free" && "bg-success-soft text-success-soft-foreground",
        item.cost === "Paid" && "bg-founder-soft text-founder-soft-foreground",
        item.cost === "Invite only" && "bg-college-soft text-college-soft-foreground"
      )}
    >
      {item.cost}
    </span>
  );
}

/** The card title links to the detail page; the apply link sits above that stretched link. */
export function InitiativeCard({ item }: { item: Initiative }) {
  return (
    <article className="relative flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-shadow hover:shadow-md">
      <div className="flex items-center justify-between gap-2">
        <Badge variant="secondary">{categoryLabel[item.category]}</Badge>
        <CostBadge item={item} />
      </div>
      <h3 className="mt-4 text-lg font-semibold">
        <Link href={`/initiatives/${item.id}`} className="after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-ring">
          <ViewTransition name={`initiative-${item.id}`} share="morph" default="none">
            <span className="inline-block">{item.name}</span>
          </ViewTransition>
        </Link>
      </h3>
      <p className="mt-1 flex-1 text-sm text-muted-foreground">{item.summary}</p>
      <p className="mt-4 text-xs text-muted-foreground">{item.format}</p>
      <div className="mt-4 flex items-center justify-between gap-3">
        <SmartLink
          href={item.applyUrl}
          className="relative z-10 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
        >
          {item.applyLabel} <ArrowRight className="size-4" aria-hidden />
        </SmartLink>
        <span className="text-xs font-medium text-muted-foreground">Details</span>
      </div>
    </article>
  );
}
