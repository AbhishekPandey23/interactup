import type { Metadata } from "next";
import { Marquee } from "@/components/site/marquee";
import { PageIntro } from "@/components/site/page-intro";
import { Section, SectionHeader } from "@/components/site/section";
import { StepTrack } from "@/components/site/story";
import { SpeakerBooth } from "@/components/speak/speaker-booth";
import { pageStories, siteContent, speakContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "30-second speaker booth",
  description: speakContent.lead,
};

export default function SpeakPage() {
  return (
    <>
      <PageIntro path="/speak" caption="Speaker booth" title="Speak for 30 seconds." pill="30 seconds" lead={speakContent.lead}>
        <a href="#booth" className="label-mono inline-flex h-10 items-center rounded-full bg-foreground px-5 text-background hover:bg-foreground/85">
          Start below ↓
        </a>
      </PageIntro>

      <div id="booth" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-4 sm:px-6">
        <SpeakerBooth content={speakContent} communityUrl={siteContent.links.whatsappSpeakingGroup} />
      </div>

      <Section>
        <SectionHeader index={1} kicker="How it works" title="Three steps, thirty seconds" />
        <StepTrack steps={pageStories.extras.speakSteps} className="mt-12" />
      </Section>

      <Section innerClassName="pt-0 sm:pt-0">
        <SectionHeader index={2} kicker="Topics" title="What you might get" lead={`${speakContent.topics.length} prompts and counting. Every round picks one at random.`} />
        <div className="mt-10">
          <Marquee items={speakContent.topics} label="Example topics" />
        </div>
      </Section>
    </>
  );
}
