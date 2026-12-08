import type { Metadata } from "next";
import { PageIntro } from "@/components/site/page-intro";
import { SpeakerBooth } from "@/components/speak/speaker-booth";
import { siteContent, speakContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "30-second speaker booth",
  description: speakContent.lead,
};

export default function SpeakPage() {
  return (
    <>
      <PageIntro title="30-second speaker booth" lead={speakContent.lead} />
      <div className="mx-auto max-w-6xl px-4 pt-4 pb-20 sm:px-6">
        <SpeakerBooth content={speakContent} communityUrl={siteContent.links.whatsappSpeakingGroup} />
      </div>
    </>
  );
}
