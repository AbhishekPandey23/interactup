import Link from "next/link";
import { InitiativeCard } from "@/components/initiatives/initiative-card";
import { Section, SectionHeader } from "@/components/site/section";
import type { Initiative } from "@/content/types";

export function InitiativesPreview({ items, featuredIds }: { items: Initiative[]; featuredIds: string[] }) {
  const featured = featuredIds
    .map((id) => items.find((item) => item.id === id))
    .filter((item): item is Initiative => Boolean(item));
  return (
    <Section>
      <SectionHeader
        title="Pick an initiative"
        lead="Speaking, wellness, career, startup and creative circles. Join in two taps."
        action={
          <Link href="/initiatives" className="text-sm font-semibold text-primary hover:underline">
            See all {items.length}
          </Link>
        }
      />
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((item) => (
          <li key={item.id}>
            <InitiativeCard item={item} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
