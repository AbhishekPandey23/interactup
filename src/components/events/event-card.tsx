import { SmartLink } from "@/components/site/smart-link";
import type { EventItem } from "@/content/types";
import { cn } from "@/lib/utils";
import { AddToCalendar, Countdown } from "./event-actions";

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  weekday: "short",
  day: "numeric",
  month: "short",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Asia/Kolkata",
});

const kindTone: Record<EventItem["kind"], string> = {
  Competition: "bg-primary text-primary-foreground",
  Workshop: "bg-violet text-violet-foreground",
  Challenge: "bg-foreground text-background",
  Meetup: "bg-brand text-background",
};

/** An event as a ticket: the main stub with the title, a perforated tear line, and a stub with when, where and Register. */
export function EventCard({ event, index }: { event: EventItem; index?: number }) {
  const hasDate = Boolean(event.date);
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-card ring-1 ring-border transition-transform duration-300 hover:-rotate-1">
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <span className={cn("label-mono rounded-md px-2 py-1", kindTone[event.kind])}>{event.kind}</span>
          {index !== undefined && <span className="font-mono text-xs text-muted-foreground">No. {String(index + 1).padStart(3, "0")}</span>}
        </div>
        <h3 className="mt-5 text-2xl leading-tight font-semibold tracking-tight text-balance">{event.title}</h3>
        <p className="mt-2 flex-1 text-sm text-muted-foreground">{event.summary}</p>
      </div>
      {/* Tear line with punched holes at both edges */}
      <div aria-hidden className="relative h-0 border-t-2 border-dashed border-border">
        <span className="absolute -top-3 -left-3 size-6 rounded-full bg-background ring-1 ring-border" />
        <span className="absolute -top-3 -right-3 size-6 rounded-full bg-background ring-1 ring-border" />
      </div>
      <div className="grid gap-4 p-5 sm:p-6">
        <dl className="grid grid-cols-2 gap-3">
          <div>
            <dt className="label-mono text-muted-foreground">When</dt>
            <dd className="mt-1 text-sm font-medium">
              {hasDate ? <time dateTime={event.date}>{dateFormat.format(new Date(event.date))} IST</time> : "Shared on WhatsApp"}
            </dd>
          </div>
          <div>
            <dt className="label-mono text-muted-foreground">Where</dt>
            <dd className="mt-1 text-sm font-medium">{event.location}</dd>
          </div>
        </dl>
        {hasDate && (
          <p className="text-sm">
            <Countdown date={event.date} />
          </p>
        )}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SmartLink
            href={event.applyUrl}
            className="rounded-full bg-primary px-5 py-2.5 text-center text-sm font-semibold text-primary-foreground hover:bg-primary/85"
          >
            Register
          </SmartLink>
          {hasDate && <AddToCalendar event={event} />}
        </div>
      </div>
    </article>
  );
}
