import { Hero } from "@/components/home/hero";
import { RolePicker } from "@/components/home/role-picker";
import { ImpactCounters } from "@/components/home/impact-counters";
import { InitiativesPreview } from "@/components/home/initiatives-preview";
import { PracticeTools } from "@/components/home/practice-tools";
import { EventsPreview } from "@/components/home/events-preview";
import { PartnerBand } from "@/components/home/partner-band";
import { eventList, initiativeList, roleList, siteContent } from "@/lib/content";

const featuredInitiatives = [
  "fluency-sessions",
  "connect-circle",
  "mind-nutrients",
  "weekend-showcases",
  "startup-launchpad",
  "theatre-collective",
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <RolePicker roles={roleList} />
      <ImpactCounters stats={siteContent.stats} />
      <InitiativesPreview items={initiativeList} featuredIds={featuredInitiatives} />
      <EventsPreview events={eventList} />
      <PracticeTools />
      <PartnerBand />
    </>
  );
}
