"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Initiative, InitiativeCategory } from "@/content/types";
import { categoryLabel, categoryOrder } from "@/lib/content";
import { FilterChip } from "@/components/site/filter-chip";
import { cn } from "@/lib/utils";
import { InitiativeCard } from "./initiative-card";

const ALL = "all";

function FilterChips({
  counts,
  selected,
  onSelect,
}: {
  counts: Record<string, number>;
  selected: string;
  onSelect?: (value: string) => void;
}) {
  const options = [ALL, ...categoryOrder.filter((c) => counts[c])];
  return (
    <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
      {options.map((value) => {
        const active = value === selected;
        return (
          <FilterChip key={value} active={active} onClick={() => onSelect?.(value)}>
            {value === ALL ? "All" : categoryLabel[value as InitiativeCategory]}
            <span className={cn("text-xs", active ? "text-background/70" : "text-muted-foreground")}>
              {value === ALL ? counts[ALL] : counts[value]}
            </span>
          </FilterChip>
        );
      })}
    </div>
  );
}

function countByCategory(items: Initiative[]) {
  const counts: Record<string, number> = { [ALL]: items.length };
  for (const item of items) counts[item.category] = (counts[item.category] ?? 0) + 1;
  return counts;
}

function Grid({ items }: { items: Initiative[] }) {
  return (
    <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.id}>
          <InitiativeCard item={item} />
        </li>
      ))}
    </ul>
  );
}

/** Shown in the static shell before the URL's ?category= is known. */
export function InitiativeBrowserFallback({ items }: { items: Initiative[] }) {
  return (
    <>
      <FilterChips counts={countByCategory(items)} selected={ALL} />
      <Grid items={items} />
    </>
  );
}

/** Category filter kept in the URL (?category=speaking) so a filtered list can be shared. */
export function InitiativeBrowser({ items }: { items: Initiative[] }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const raw = searchParams.get("category") ?? ALL;
  const selected = raw === ALL || categoryOrder.includes(raw as InitiativeCategory) ? raw : ALL;
  const visible = selected === ALL ? items : items.filter((item) => item.category === selected);

  function select(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === ALL) params.delete("category");
    else params.set("category", value);
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  return (
    <>
      <FilterChips counts={countByCategory(items)} selected={selected} onSelect={select} />
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "initiative" : "initiatives"}
      </p>
      <Grid items={visible} />
    </>
  );
}
