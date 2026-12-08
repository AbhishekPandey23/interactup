import type { Metadata } from "next";
import { InitiativeCard } from "@/components/initiatives/initiative-card";
import { ScrollStatement } from "@/components/home/scroll-statement";
import { pageNumber } from "@/components/site/nav-links";
import { Section, SectionHeader } from "@/components/site/section";
import { SectionRail } from "@/components/site/section-rail";
import { SmartLink } from "@/components/site/smart-link";
import { PhotoStack, SplitIntro, StepTrack } from "@/components/site/story";
import { buttonVariants } from "@/components/ui/button";
import { foundersContent as c, getInitiatives, pageStories, siteContent, whatsappMessageLink } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "For founders",
  description: c.lead,
};

const joinGroupLink = whatsappMessageLink("Hi! I'm interested in joining the InteractUp Startup Launchpad.");

const SECTIONS = [
  { id: "launchpad", label: "Launchpad" },
  { id: "programmes", label: "Programmes" },
];

export default function FoundersPage() {
  const place = pageNumber("/founders");
  return (
    <>
      <SplitIntro
        place={place?.label}
        caption="For founders"
        title="Build with people who show up."
        pill="show up"
        lead={c.lead}
        actions={
          <>
            <SmartLink
              href={siteContent.links.pitchDeckForm}
              className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-full bg-founder px-6 text-base text-background hover:bg-founder/90")}
            >
              Submit your pitch deck
            </SmartLink>
            <SmartLink href={joinGroupLink} className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 rounded-full px-6 text-base")}>
              Ask about the launchpad
            </SmartLink>
          </>
        }
        visual={
          <PhotoStack
            main="/images/immersion/mind-games.jpg"
            left={{ src: "/images/gallery/startup_scaleup.png", width: 497, height: 721 }}
            right={{ src: "/images/gallery/hustle_market.png", width: 717, height: 724 }}
            tag={Number(place?.number ?? 10)}
          />
        }
      />

      <ScrollStatement label="Why build here" text={pageStories.founders.statement} highlight={pageStories.founders.highlight} />

      <Section id="launchpad">
        <div className="rounded-[2rem] bg-founder-soft p-6 sm:p-10">
          <SectionHeader index={1} kicker="Launchpad" title={c.launchpad.title} lead={c.launchpad.body} />
          <StepTrack steps={c.launchpad.points} className="mt-12" />
        </div>
      </Section>

      <Section id="programmes">
        <SectionHeader index={2} kicker="Programmes" title="Programmes for builders" lead="Mix and match. Most founders start with the launchpad and one learning circle." />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {getInitiatives(c.initiativeIds).map((item) => (
            <li key={item.id}>
              <InitiativeCard item={item} />
            </li>
          ))}
        </ul>
      </Section>

      <SectionRail sections={SECTIONS} />
    </>
  );
}
