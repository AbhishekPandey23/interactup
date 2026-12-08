import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { BentoGrid, BentoTile, GlowBackdrop } from "@/components/home/bento";
import { ScrollStatement } from "@/components/home/scroll-statement";
import { Gallery } from "@/components/impact/gallery";
import { CountUp } from "@/components/motion/count-up";
import { PageIntro } from "@/components/site/page-intro";
import { Section, SectionHeader } from "@/components/site/section";
import { SectionRail } from "@/components/site/section-rail";
import { galleryList, impactContent, pageStories } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Impact and gallery",
  description: "Numbers, flagship events, leader talks and member stories from InteractUp.",
};

// "5,000+" -> 5000 and "+", so the numbers can count up.
const metrics = impactContent.metrics.map((metric) => ({
  ...metric,
  number: Number(metric.value.replace(/[^\d]/g, "")),
  suffix: metric.value.replace(/[\d,]/g, ""),
}));

const SECTIONS = [
  { id: "numbers", label: "Numbers" },
  { id: "gallery", label: "Gallery" },
  { id: "voices", label: "Voices" },
];

export default function ImpactPage() {
  return (
    <>
      <PageIntro path="/impact" caption="Impact and gallery" title="Our impact, in pictures." pill="pictures" lead={impactContent.lead} />

      <Section id="numbers" className="relative isolate" innerClassName="pt-4 sm:pt-6">
        <GlowBackdrop />
        <h2 className="sr-only">In numbers and highlights</h2>
        <BentoGrid>
          {metrics.map((metric, i) => (
            <BentoTile key={metric.label} size={i === 0 ? "large" : "small"} tone={i === 0 ? "accent" : "glass"}>
              <p className={cn("font-heading font-semibold tracking-[-0.04em]", i === 0 ? "text-6xl sm:text-8xl" : "text-4xl sm:text-5xl")}>
                <CountUp value={metric.number} suffix={metric.suffix} />
              </p>
              <div className="mt-auto pt-4">
                <p className={cn("font-semibold", i === 0 && "text-xl")}>{metric.label}</p>
                <p className="text-sm opacity-80">{metric.note}</p>
              </div>
            </BentoTile>
          ))}
          {impactContent.highlights.map((item, i) => (
            <BentoTile key={item.title} size="wide" tone={i === 0 ? "ink" : "glass"}>
              <p className={cn("label-mono", i === 0 ? "text-[var(--path-founder)]" : "text-primary")}>{item.tag}</p>
              <h3 className="mt-2 text-xl leading-tight font-semibold tracking-tight text-balance sm:text-2xl">{item.title}</h3>
              <p className="mt-2 text-sm opacity-80">{item.body}</p>
            </BentoTile>
          ))}
          <BentoTile href="/join" tone="muted" label="Join the community">
            <p className="text-2xl leading-tight font-semibold tracking-tight text-balance">Be in the next number</p>
            <p className="mt-auto pt-4 text-sm font-semibold text-primary">Join free</p>
          </BentoTile>
        </BentoGrid>
      </Section>

      <ScrollStatement label="Why it matters" text={pageStories.impact.statement} highlight={pageStories.impact.highlight} />

      <Section id="gallery">
        <SectionHeader index={2} kicker="Gallery" title="From the stage" lead="Leader talks, speaking battles, meetups and reels from the community." />
        <div className="mt-10">
          <Gallery items={galleryList} />
        </div>
      </Section>

      <Section id="voices">
        <SectionHeader index={3} kicker="Voices" title="In members' words" />
        <ul className="mt-10 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          {impactContent.testimonials.map((item, i) => (
            <li key={item.name} className={cn(i === 0 && "lg:row-span-2")}>
              <figure
                className={cn(
                  "relative flex h-full flex-col overflow-hidden rounded-[2rem] p-7 sm:p-9",
                  i === 0 ? "bg-violet text-violet-foreground" : "bg-card ring-1 ring-border"
                )}
              >
                <span aria-hidden className="absolute -top-6 right-6 font-heading text-[10rem] leading-none opacity-20">
                  &ldquo;
                </span>
                <blockquote className={cn("relative flex-1 font-heading leading-snug font-medium tracking-tight text-pretty", i === 0 ? "text-3xl sm:text-4xl" : "text-xl")}>
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6">
                  <span className="block font-semibold">{item.name}</span>
                  <span className={cn("label-mono", i === 0 ? "opacity-80" : "text-muted-foreground")}>{item.role}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/join" className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-full px-6 text-base")}>
            Join the community
          </Link>
          <Link href="/colleges" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 rounded-full px-6 text-base")}>
            Bring InteractUp to your college
          </Link>
        </div>
      </Section>

      <SectionRail sections={SECTIONS} />
    </>
  );
}
