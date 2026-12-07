import { Hero } from "@/components/home/hero";
import { RolePicker } from "@/components/home/role-picker";
import { ImpactCounters } from "@/components/home/impact-counters";
import { InitiativesPreview } from "@/components/home/initiatives-preview";
import { EventsPreview } from "@/components/home/events-preview";
import { PartnerBand } from "@/components/home/partner-band";
import { eventList, initiativeList, roleList, siteContent } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <Hero />
      <RolePicker roles={roleList} />
      <ImpactCounters stats={siteContent.stats} />
      <InitiativesPreview items={initiativeList} />
      <EventsPreview events={eventList} />
      <PartnerBand />
    </>
  );
}
