import Link from "next/link";
import { EventCard } from "@/components/events/event-card";
import { Section, SectionHeader } from "@/components/site/section";
import type { EventItem } from "@/content/types";

export function EventsPreview({ events }: { events: EventItem[] }) {
  return (
    <Section className="bg-secondary/60">
      <SectionHeader
        title="Happening now"
        lead="Don't just watch. Jump in."
        action={
          <Link href="/events" className="text-sm font-semibold text-primary hover:underline">
            All events and news
          </Link>
        }
      />
      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {events.slice(0, 3).map((event) => (
          <li key={event.id}>
            <EventCard event={event} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
