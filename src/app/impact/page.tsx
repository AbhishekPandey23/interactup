import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Gallery } from "@/components/impact/gallery";
import { PageIntro } from "@/components/site/page-intro";
import { Section, SectionHeader } from "@/components/site/section";
import { galleryList, impactContent } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Impact and gallery",
  description: "Numbers, flagship events, leader talks and member stories from InteractUp.",
};

export default function ImpactPage() {
  return (
    <>
      <PageIntro title="Our impact" lead={impactContent.lead} />

      <Section innerClassName="pt-4 sm:pt-6">
        <h2 className="sr-only">In numbers</h2>
        <dl className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          {impactContent.metrics.map((metric) => (
            <div key={metric.label} className="flex flex-col rounded-2xl border border-border bg-card p-5">
              <dt className="text-sm font-medium">{metric.label}</dt>
              <dd className="order-first font-heading text-4xl font-bold text-primary sm:text-5xl">{metric.value}</dd>
              <dd className="mt-1 text-sm text-muted-foreground">{metric.note}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section className="bg-foreground text-background">
        <h2 className="text-3xl font-bold sm:text-4xl">Highlights</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {impactContent.highlights.map((item) => (
            <li key={item.title} className="rounded-2xl bg-background/5 p-6 ring-1 ring-background/10">
              <p className="text-sm font-semibold text-primary">{item.tag}</p>
              <h3 className="mt-2 text-xl font-semibold text-balance">{item.title}</h3>
              <p className="mt-2 text-sm text-background/75">{item.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="gallery">
        <SectionHeader title="Gallery" lead="Leader talks, speaking battles, meetups and reels from the community." />
        <div className="mt-8">
          <Gallery items={galleryList} />
        </div>
      </Section>

      <Section className="bg-secondary/60">
        <SectionHeader title="In members' words" />
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {impactContent.testimonials.map((item) => (
            <li key={item.name}>
              <figure className="flex h-full flex-col rounded-2xl bg-card p-6 ring-1 ring-border">
                <blockquote className="flex-1 text-pretty">&ldquo;{item.quote}&rdquo;</blockquote>
                <figcaption className="mt-5 text-sm">
                  <span className="font-semibold">{item.name}</span>
                  <span className="block text-muted-foreground">{item.role}</span>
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
    </>
  );
}
