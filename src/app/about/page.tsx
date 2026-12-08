import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { BentoGrid, BentoTile, GlowBackdrop } from "@/components/home/bento";
import { ScrollStatement } from "@/components/home/scroll-statement";
import { ParallaxImage } from "@/components/motion/parallax-image";
import { Marquee } from "@/components/site/marquee";
import { pageNumber } from "@/components/site/nav-links";
import { Section, SectionHeader } from "@/components/site/section";
import { SectionRail } from "@/components/site/section-rail";
import { FactStrip, PhotoStack, SplitIntro, StepTrack } from "@/components/site/story";
import { impactContent, initiativeList, pageStories, siteContent } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description: siteContent.mission,
};

const SECTIONS = [
  { id: "values", label: "Values" },
  { id: "how", label: "How it works" },
  { id: "everything", label: "Everything we run" },
  { id: "next", label: "Next" },
];

export default function AboutPage() {
  const place = pageNumber("/about");
  return (
    <>
      <SplitIntro
        place={place?.label}
        caption="About us"
        title="Accelerating potential."
        pill="potential"
        lead={siteContent.mission}
        actions={
          <>
            <Link href="/join" className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-full px-6 text-base")}>
              Join InteractUp free
            </Link>
            <Link href="/contact" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 rounded-full px-6 text-base")}>
              Contact the team
            </Link>
          </>
        }
        visual={
          <PhotoStack
            main="/images/immersion/workshop.jpg"
            left={{ src: "/images/gallery/speaking_battle.png", width: 861, height: 480 }}
            right={{ src: "/images/immersion/evening.jpg", width: 880, height: 657 }}
            tag={Number(place?.number ?? 1)}
          />
        }
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FactStrip facts={siteContent.stats.map((s) => ({ value: s.value, suffix: s.suffix, label: s.label }))} />
      </div>

      <ScrollStatement label="Our motto" text={pageStories.about.statement} highlight={pageStories.about.highlight} />

      <Section id="values" className="relative isolate">
        <GlowBackdrop className="opacity-60" />
        <SectionHeader index={1} kicker="Values" title="Four promises to every member" />
        <BentoGrid className="mt-10">
          <BentoTile size="wide" tone="solid" className="p-0 sm:p-0">
            <ParallaxImage
              src="/images/immersion/market-challenge.jpg"
              alt="Students planning together in a Delhi courtyard"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-full min-h-44"
            />
          </BentoTile>
          {impactContent.pillars.map((pillar, i) => (
            <BentoTile key={pillar.title} size={i < 2 ? "wide" : "small"} tone={i === 0 ? "ink" : i === 1 ? "accent" : "glass"}>
              <p className="label-mono opacity-70">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-auto text-2xl leading-tight font-semibold tracking-tight text-balance">{pillar.title}</h3>
              <p className="mt-1 text-sm opacity-80">{pillar.body}</p>
            </BentoTile>
          ))}
        </BentoGrid>
      </Section>

      <Section id="how">
        <SectionHeader index={2} kicker="How it works" title="Built so anyone can start" />
        <StepTrack steps={pageStories.extras.aboutHow} className="mt-12" />
      </Section>

      <Section id="everything">
        <SectionHeader index={3} kicker="Everything we run" title={`${initiativeList.length} initiatives, one community`} />
        <div className="mt-10">
          <Marquee items={initiativeList.map((i) => i.name)} label="Initiatives" />
        </div>
      </Section>

      <Section id="next">
        <SectionHeader index={4} kicker="Next" title="Go deeper" />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {[
            { href: "/volunteer", title: "Meet the people who run it", body: "Students and alumni who volunteer a tenure on the National Core Committee.", tone: "bg-violet text-violet-foreground" },
            { href: "/impact", title: "See what we have done", body: "Numbers, flagship events, leader talks and member stories.", tone: "bg-card ring-1 ring-border" },
          ].map((link) => (
            <Link key={link.href} href={link.href} className={cn("group relative rounded-3xl p-8 transition-shadow hover:shadow-xl", link.tone)}>
              <ArrowUpRight className="absolute top-6 right-6 size-6 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              <h2 className="max-w-sm text-3xl leading-tight font-semibold tracking-tight">{link.title}</h2>
              <p className="mt-2 max-w-md opacity-80">{link.body}</p>
            </Link>
          ))}
        </div>
      </Section>

      <SectionRail sections={SECTIONS} />
    </>
  );
}
