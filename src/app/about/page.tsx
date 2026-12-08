import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { PageIntro } from "@/components/site/page-intro";
import { Section, SectionHeader } from "@/components/site/section";
import { impactContent, siteContent } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description: siteContent.mission,
};

const howItWorks = [
  { title: "Free for students", body: "Almost every initiative costs nothing. The few paid programmes say so upfront." },
  { title: "Run by peers", body: "Members and the National Core Committee run the circles, showcases and chapters." },
  { title: "Small groups", body: "Fluency batches of 4, learning circles of 6 to 7, wellness circles of 10 to 12." },
  { title: "Online and offline", body: "Weekly sessions online, with city meetups and campus chapters across India." },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro title="Accelerating potential" lead={siteContent.mission} />

      <Section innerClassName="pt-4 sm:pt-6">
        <figure className="rounded-3xl bg-accent p-8 sm:p-12">
          <blockquote className="font-heading text-3xl leading-tight font-bold text-balance text-accent-foreground sm:text-4xl">
            &ldquo;{siteContent.tagline}&rdquo;
          </blockquote>
          <figcaption className="mt-4 text-accent-foreground/80">The idea InteractUp is built on</figcaption>
        </figure>
      </Section>

      <Section>
        <SectionHeader title="What we stand for" lead="Four promises we make to every member." />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {impactContent.pillars.map((pillar) => (
            <li key={pillar.title} className="rounded-2xl border border-border bg-card p-6">
              <h3 className="text-xl font-semibold">{pillar.title}</h3>
              <p className="mt-2 text-muted-foreground">{pillar.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="bg-secondary/60">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader title="How InteractUp works" />
            <dl className="mt-6 grid gap-5 sm:grid-cols-2">
              {howItWorks.map((item) => (
                <div key={item.title}>
                  <dt className="font-semibold">{item.title}</dt>
                  <dd className="mt-1 text-sm text-muted-foreground">{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative aspect-[880/491] overflow-hidden rounded-3xl">
            <Image
              src="/images/immersion/workshop.jpg"
              alt="Students discussing ideas around a table covered in sticky notes"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="/volunteer" className="group rounded-3xl border border-border bg-card p-8 transition-shadow hover:shadow-md">
            <h2 className="text-2xl font-bold">Meet the people who run it</h2>
            <p className="mt-2 text-muted-foreground">
              The National Core Committee is students and alumni who volunteer a tenure. Rosters are being updated.
            </p>
            <span className="mt-5 inline-flex items-center gap-1 font-semibold text-primary">
              Join the committee <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </span>
          </Link>
          <Link href="/impact" className="group rounded-3xl border border-border bg-card p-8 transition-shadow hover:shadow-md">
            <h2 className="text-2xl font-bold">See what we have done</h2>
            <p className="mt-2 text-muted-foreground">Numbers, flagship events, leader talks and member stories.</p>
            <span className="mt-5 inline-flex items-center gap-1 font-semibold text-primary">
              Impact and gallery <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </span>
          </Link>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/join" className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-full px-6 text-base")}>
            Join InteractUp free
          </Link>
          <Link href="/contact" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 rounded-full px-6 text-base")}>
            Contact the team
          </Link>
        </div>
      </Section>
    </>
  );
}
