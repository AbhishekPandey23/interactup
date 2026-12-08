import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AnnouncementList } from "@/components/events/announcement-list";
import { EventCard } from "@/components/events/event-card";
import { GlowBackdrop } from "@/components/home/bento";
import { Marquee } from "@/components/site/marquee";
import { pageNumber } from "@/components/site/nav-links";
import { NumberTag } from "@/components/site/number-tag";
import { Section, SectionHeader } from "@/components/site/section";
import { SectionRail } from "@/components/site/section-rail";
import { SmartLink } from "@/components/site/smart-link";
import { SplitIntro } from "@/components/site/story";
import { buttonVariants } from "@/components/ui/button";
import { announcementList, eventList, galleryList, pageStories, siteContent } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Events and news",
  description: "Competitions, workshops, meetups and community news from InteractUp.",
};

const SECTIONS = [
  { id: "upcoming", label: "Upcoming" },
  { id: "formats", label: "Formats" },
  { id: "news", label: "News" },
];

const battles = galleryList.filter((g) => g.category === "battles" && g.type === "image");

export default function EventsPage() {
  const place = pageNumber("/events");
  return (
    <>
      <SplitIntro
        place={place?.label}
        caption="Events and news"
        title="Show up, speak up."
        pill="speak up"
        lead="Competitions, workshops and meetups you can join. Every win counts toward your streak certificates."
        actions={
          <>
            <SmartLink href={siteContent.links.whatsappCommunity} className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-full px-6 text-base")}>
              Get event alerts on WhatsApp
            </SmartLink>
            <Link href="/grow" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 rounded-full px-6 text-base")}>
              How streaks work
            </Link>
          </>
        }
        visual={
          <div aria-hidden className="relative mx-auto aspect-square w-full max-w-md">
            {battles.slice(0, 3).map((b, i) => (
              <div
                key={b.id}
                className={cn(
                  "absolute overflow-hidden rounded-2xl shadow-2xl ring-4 ring-card",
                  i === 0 && "top-[4%] left-[4%] w-[46%] -rotate-6",
                  i === 1 && "top-[16%] right-[2%] w-[46%] rotate-6",
                  i === 2 && "bottom-[2%] left-[24%] z-10 w-[52%] -rotate-1"
                )}
              >
                <Image src={b.src} alt="" width={b.width} height={b.height} sizes="14rem" className="h-auto w-full" priority />
              </div>
            ))}
            <NumberTag n={Number(place?.number ?? 3)} className="absolute top-0 right-[10%] z-20 h-12 min-w-14 text-lg" />
          </div>
        }
      />

      <Section id="upcoming" className="relative isolate" innerClassName="pt-6 sm:pt-10">
        <GlowBackdrop className="opacity-60" />
        <SectionHeader index={1} kicker="Upcoming" title="Pick a ticket" lead="Register in two taps. Dates go out in the WhatsApp community first." />
        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {eventList.map((event, i) => (
            <li key={event.id}>
              <EventCard event={event} index={i} />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="formats">
        <SectionHeader index={2} kicker="Formats" title="What happens on stage" lead="From 60-second JAM rounds to a mock UN. A new format most weekends." />
        <div className="mt-10">
          <Marquee
            label="Formats"
            items={pageStories.extras.eventFormats}
          />
        </div>
      </Section>

      <Section id="news">
        <SectionHeader index={3} kicker="News" title="Community news" lead="Open slots, new chapters and milestones." />
        <div className="mt-10">
          <AnnouncementList items={announcementList} />
        </div>
      </Section>

      <SectionRail sections={SECTIONS} />
    </>
  );
}
