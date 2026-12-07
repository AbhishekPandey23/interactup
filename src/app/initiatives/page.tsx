import type { Metadata } from "next";
import { InitiativeCard } from "@/components/home/initiatives-preview";
import { PageIntro } from "@/components/site/page-intro";
import { initiativeList } from "@/lib/content";

export const metadata: Metadata = { title: "Initiatives" };

// Day 2 (Dec 5): add category filters and a detail panel per initiative.
export default function InitiativesPage() {
  return (
    <>
      <PageIntro title="Initiatives" lead="Every circle, programme and network InteractUp runs. Pick one and apply in two taps." />
      <div className="mx-auto grid max-w-6xl gap-4 px-4 pb-20 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        {initiativeList.map((item) => (
          <InitiativeCard key={item.id} item={item} />
        ))}
      </div>
    </>
  );
}
