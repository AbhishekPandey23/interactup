"use client";

import { useEffect, useState } from "react";
import { CalendarPlus } from "lucide-react";
import type { EventItem } from "@/content/types";

function toIcsDate(date: Date) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function escapeIcs(text: string) {
  return text.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/[,;]/g, (m) => `\\${m}`);
}

function buildIcs(event: EventItem) {
  const start = new Date(event.date);
  const end = new Date(start.getTime() + event.durationMinutes * 60_000);
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//InteractUp//Events//EN",
    "BEGIN:VEVENT",
    `UID:${event.id}@interactup.in`,
    `DTSTAMP:${toIcsDate(new Date())}`,
    `DTSTART:${toIcsDate(start)}`,
    `DTEND:${toIcsDate(end)}`,
    `SUMMARY:${escapeIcs(event.title)}`,
    `DESCRIPTION:${escapeIcs(`${event.summary}\n\nRegister: ${event.applyUrl}`)}`,
    `LOCATION:${escapeIcs(event.location)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

/** Downloads an .ics file the phone's calendar app can open. */
export function AddToCalendar({ event }: { event: EventItem }) {
  function download() {
    const blob = new Blob([buildIcs(event)], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${event.id}.ics`;
    link.click();
    URL.revokeObjectURL(url);
  }
  return (
    <button
      type="button"
      onClick={download}
      className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
    >
      <CalendarPlus className="size-4" aria-hidden /> Add to calendar
    </button>
  );
}

function describe(ms: number) {
  if (ms <= 0) return "Happening now or finished";
  const minutes = Math.floor(ms / 60_000);
  const days = Math.floor(minutes / 1440);
  const hours = Math.floor((minutes % 1440) / 60);
  if (days > 0) return `Starts in ${days} day${days === 1 ? "" : "s"}, ${hours} h`;
  if (hours > 0) return `Starts in ${hours} h ${minutes % 60} min`;
  return `Starts in ${minutes} min`;
}

/** Time left until the event. Renders nothing until mounted, so the static page never shows a stale count. */
export function Countdown({ date }: { date: string }) {
  const [label, setLabel] = useState<string | null>(null);
  useEffect(() => {
    const target = new Date(date).getTime();
    const tick = () => setLabel(describe(target - Date.now()));
    tick();
    const timer = window.setInterval(tick, 60_000);
    return () => window.clearInterval(timer);
  }, [date]);
  if (!label) return null;
  return <span className="font-semibold text-primary">{label}</span>;
}
