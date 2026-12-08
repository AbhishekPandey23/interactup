import type { Metadata } from "next";
import Link from "next/link";
import { AnnouncementList } from "@/components/events/announcement-list";
import { EventCard } from "@/components/events/event-card";
import { PageIntro } from "@/components/site/page-intro";
import { Section, SectionHeader } from "@/components/site/section";
import { SmartLink } from "@/components/site/smart-link";
import { buttonVariants } from "@/components/ui/button";
import { announcementList, eventList, siteContent } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Events and news",
  description: "Competitions, workshops, meetups and community news from InteractUp.",
};

export default function EventsPage() {
  return (
    <>
      <PageIntro
        title="Events and news"
        lead="Competitions, workshops and meetups you can join. Every win counts toward your streak certificates."
      >
        <SmartLink
          href={siteContent.links.whatsappCommunity}
          className={cn(buttonVariants({ size: "lg" }), "h-11 rounded-full px-5")}
        >
          Get event alerts on WhatsApp
        </SmartLink>
        <Link href="/grow" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 rounded-full px-5")}>
          How streaks work
        </Link>
      </PageIntro>

      <Section innerClassName="pt-6 sm:pt-8">
        <h2 className="sr-only">Upcoming events</h2>
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {eventList.map((event) => (
            <li key={event.id}>
              <EventCard event={event} />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="news" className="bg-secondary/60">
        <SectionHeader title="Community news" lead="Open slots, new chapters and milestones." />
        <div className="mt-8">
          <AnnouncementList items={announcementList} />
        </div>
      </Section>
    </>
  );
}
