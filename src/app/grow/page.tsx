import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { PostBuilder } from "@/components/grow/post-builder";
import { StreakSimulator } from "@/components/grow/streak-simulator";
import { PageIntro } from "@/components/site/page-intro";
import { Section, SectionHeader } from "@/components/site/section";
import { growContent } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Streaks and certificates",
  description: growContent.lead,
};

export default function GrowPage() {
  return (
    <>
      <PageIntro title="Streaks and certificates" lead={growContent.lead}>
        <Link href="/events" className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-full px-6 text-base")}>
          Find a competition
        </Link>
      </PageIntro>

      <Section innerClassName="pt-6 sm:pt-8">
        <h2 className="sr-only">The rules</h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {growContent.rules.map((rule) => (
            <li key={rule.title} className="rounded-2xl border border-border bg-card p-6">
              <h3 className="text-lg font-semibold">{rule.title}</h3>
              <p className="mt-1 text-muted-foreground">{rule.body}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <StreakSimulator levels={growContent.levels} />
        </div>
      </Section>

      <Section id="linkedin" className="bg-secondary/60">
        <SectionHeader
          title="Turn your win into a LinkedIn post"
          lead="Pick what you did, add one sentence, and copy a post that is ready to share."
        />
        <div className="mt-8">
          <PostBuilder milestones={growContent.milestones} />
        </div>
      </Section>
    </>
  );
}
