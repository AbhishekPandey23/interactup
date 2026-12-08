import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { PostBuilder } from "@/components/grow/post-builder";
import { StreakSimulator } from "@/components/grow/streak-simulator";
import { PageIntro } from "@/components/site/page-intro";
import { Section, SectionHeader } from "@/components/site/section";
import { SectionRail } from "@/components/site/section-rail";
import { FactStrip, StepTrack } from "@/components/site/story";
import { growContent } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Streaks and certificates",
  description: growContent.lead,
};

const SECTIONS = [
  { id: "rules", label: "Rules" },
  { id: "ladder", label: "Ladder" },
  { id: "linkedin", label: "LinkedIn" },
];

export default function GrowPage() {
  return (
    <>
      <PageIntro path="/grow" caption="Streaks and certificates" title="Wins become certificates." pill="certificates" lead={growContent.lead}>
        <Link href="/events" className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-full px-6 text-base")}>
          Find a competition
        </Link>
        <a href="#ladder" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 rounded-full px-6 text-base")}>
          Try the ladder
        </a>
      </PageIntro>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FactStrip
          facts={[
            { value: growContent.levels.length, label: "Certificate levels" },
            { value: "0", label: "Ranks lost on a loss" },
            { value: "1 ID", label: "To verify each certificate" },
          ]}
        />
      </div>

      <Section id="rules">
        <SectionHeader index={1} kicker="Rules" title="Three rules, no fear" />
        <StepTrack steps={growContent.rules} className="mt-12" />
      </Section>

      <Section id="ladder">
        <SectionHeader index={2} kicker="Ladder" title="Try the ladder" lead="Win and lose a few matches to see how your rank holds." />
        <div className="mt-10">
          <StreakSimulator levels={growContent.levels} />
        </div>
      </Section>

      <Section id="linkedin">
        <SectionHeader
          index={3}
          kicker="LinkedIn"
          title="Turn your win into a post"
          lead="Pick what you did, add one sentence, and copy a post that is ready to share."
        />
        <div className="mt-10">
          <PostBuilder milestones={growContent.milestones} />
        </div>
      </Section>

      <SectionRail sections={SECTIONS} />
    </>
  );
}
