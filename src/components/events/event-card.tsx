import { CalendarDays, MapPin } from "lucide-react";
import { SmartLink } from "@/components/site/smart-link";
import type { EventItem } from "@/content/types";
import { AddToCalendar, Countdown } from "./event-actions";

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  weekday: "short",
  day: "numeric",
  month: "short",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Asia/Kolkata",
});

export function EventCard({ event }: { event: EventItem }) {
  const hasDate = Boolean(event.date);
  return (
    <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-5">
      <p className="text-sm font-semibold text-primary">{event.kind}</p>
      <h3 className="mt-1 text-lg font-semibold">{event.title}</h3>
      <p className="mt-1 flex-1 text-sm text-muted-foreground">{event.summary}</p>
      <div className="mt-4 space-y-1.5 text-sm text-muted-foreground">
        <p className="flex items-center gap-1.5">
          <CalendarDays className="size-4 shrink-0" aria-hidden />
          {hasDate ? <time dateTime={event.date}>{dateFormat.format(new Date(event.date))} IST</time> : "Next date shared in the WhatsApp community"}
        </p>
        <p className="flex items-center gap-1.5">
          <MapPin className="size-4 shrink-0" aria-hidden /> {event.location}
        </p>
        {hasDate && (
          <p>
            <Countdown date={event.date} />
          </p>
        )}
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <SmartLink
          href={event.applyUrl}
          className="rounded-full bg-primary px-5 py-2.5 text-center text-sm font-semibold text-primary-foreground hover:bg-primary/85"
        >
          Register
        </SmartLink>
        {hasDate && <AddToCalendar event={event} />}
      </div>
    </article>
  );
}
