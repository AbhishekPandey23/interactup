import { CalendarDays } from "lucide-react";
import type { EventItem } from "@/content/types";

export function EventCard({ event }: { event: EventItem }) {
  return (
    <article className="flex flex-col rounded-2xl border border-border bg-card p-5">
      <p className="text-xs font-semibold tracking-wide text-primary uppercase">{event.kind}</p>
      <h3 className="mt-2 text-lg font-semibold">{event.title}</h3>
      <p className="mt-1 flex-1 text-sm text-muted-foreground">{event.summary}</p>
      <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
        <CalendarDays className="size-3.5" /> {event.date || "Next date announced in the community"}
      </p>
      <a
        href={event.applyUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 rounded-full bg-primary px-4 py-2 text-center text-sm font-semibold text-primary-foreground hover:bg-primary/85"
      >
        Register
      </a>
    </article>
  );
}

export function EventsPreview({ events }: { events: EventItem[] }) {
  return (
    <section className="bg-secondary/60">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-bold sm:text-4xl">Happening now</h2>
        <p className="mt-2 text-muted-foreground">Don&apos;t just watch. Jump in.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {events.map((e) => (
            <EventCard key={e.id} event={e} />
          ))}
        </div>
      </div>
    </section>
  );
}
