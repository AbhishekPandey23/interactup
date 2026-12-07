import type { Metadata } from "next";
import { EventCard } from "@/components/home/events-preview";
import { PageIntro } from "@/components/site/page-intro";
import { eventList } from "@/lib/content";

export const metadata: Metadata = { title: "Events" };

// Day 2 (Dec 5): add countdowns and "Add to calendar" once dates are in events.json.
export default function EventsPage() {
  return (
    <>
      <PageIntro title="Events" lead="Competitions, workshops and challenges you can join this month." />
      <div className="mx-auto grid max-w-6xl gap-4 px-4 pb-20 sm:px-6 md:grid-cols-3">
        {eventList.map((e) => (
          <EventCard key={e.id} event={e} />
        ))}
      </div>
    </>
  );
}
