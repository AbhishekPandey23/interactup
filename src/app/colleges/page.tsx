import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { BentoGrid, BentoTile, GlowBackdrop } from "@/components/home/bento";
import { CohortPlanner } from "@/components/colleges/cohort-planner";
import { CycleRing } from "@/components/colleges/cycle-ring";
import { Marquee } from "@/components/site/marquee";
import { Radar } from "@/components/colleges/radar";
import { SectionRail } from "@/components/site/section-rail";
import { ParallaxImage } from "@/components/motion/parallax-image";
import { InquiryForm } from "@/components/site/inquiry-form";
import { pageNumber } from "@/components/site/nav-links";
import { NumberTag } from "@/components/site/number-tag";
import { Section, SectionHeader } from "@/components/site/section";
import { immersionContent as c } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "For colleges: University Immersion Program",
  description: c.lead,
};

const SECTIONS = [
  { id: "approach", label: "Method" },
  { id: "workshops", label: "Workshops" },
  { id: "assessment", label: "Assessment" },
  { id: "market-challenge", label: "Market" },
  { id: "evenings", label: "Delhi" },
  { id: "estimate", label: "Plan and cost" },
  { id: "included", label: "Included" },
  { id: "after", label: "After" },
  { id: "proposal", label: "Proposal" },
];

/** A numbered list with hairlines between rows, like a spec sheet. */
function SpecList({ title, items, tone }: { title: string; items: string[]; tone: "primary" | "violet" }) {
  return (
    <div>
      <h3 className="label-mono text-muted-foreground">{title}</h3>
      <ol className="mt-4 border-t border-foreground/15">
        {items.map((item, i) => (
          <li key={item} className="flex items-baseline gap-4 border-b border-foreground/15 py-3.5">
            <span className={cn("font-mono text-xs font-semibold", tone === "primary" ? "text-primary" : "text-violet")}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-lg font-medium tracking-tight">{item}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function CollegesPage() {
  const place = pageNumber("/colleges");
  const [main, wide, ...small] = c.workshops;

  return (
    <>
      {/* Intro: the promise on the left, a small stack of real photos on the right */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-12 pb-10 sm:px-6 sm:pt-16 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <p className="label-mono text-muted-foreground">
            <span className="mr-2 text-foreground">({place?.label})</span>For colleges · deans, IQAC and placement cells
          </p>
          <h1 className="mt-4 text-5xl leading-[0.95] text-balance sm:text-7xl">
            Where theory meets the{" "}
            <span className="inline-block rounded-full bg-violet px-[0.2em] pb-[0.05em] text-violet-foreground">real world</span>.
          </h1>
          <p className="mt-5 text-lg text-pretty text-muted-foreground">{c.lead}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#proposal" className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-full bg-college px-6 text-base hover:bg-college/90")}>
              Request a proposal
            </a>
            <a href="#estimate" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 rounded-full px-6 text-base")}>
              Plan your cohort
            </a>
          </div>
        </div>
        <div aria-hidden className="relative mx-auto aspect-[5/4] w-full max-w-lg">
          <div className="absolute inset-x-[6%] top-0 bottom-[14%] overflow-hidden rounded-[2rem] shadow-2xl ring-4 ring-card">
            <Image src="/images/immersion/pitch.jpg" alt="" fill priority sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
          </div>
          <div className="absolute bottom-0 left-0 w-[42%] -rotate-6 overflow-hidden rounded-2xl shadow-xl ring-4 ring-card">
            <Image src="/images/immersion/market-challenge.jpg" alt="" width={880} height={657} sizes="16rem" className="h-auto w-full" />
          </div>
          <div className="absolute right-0 bottom-[4%] w-[38%] rotate-3 overflow-hidden rounded-2xl shadow-xl ring-4 ring-card">
            <Image src="/images/immersion/evening.jpg" alt="" width={880} height={657} sizes="14rem" className="h-auto w-full" />
          </div>
          <NumberTag n={Number(place?.number ?? 8)} className="absolute -top-3 right-[2%] h-12 min-w-14 text-lg" />
        </div>
      </section>

      {/* The programme at a glance, as one spec strip */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <dl className="grid grid-cols-2 overflow-hidden rounded-3xl bg-foreground text-background md:grid-cols-4">
          {c.facts.map((fact, i) => (
            <div
              key={fact.label}
              className={cn(
                "flex flex-col p-5 sm:p-6",
                i % 2 === 1 && "border-l border-background/15",
                i === 2 && "md:border-l md:border-background/15",
                i > 1 && "border-t border-background/15 md:border-t-0"
              )}
            >
              <dt className="label-mono text-background/60">{fact.label}</dt>
              <dd className="order-first font-heading text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Section id="approach">
        <SectionHeader index={1} kicker="Method" title="How students learn" lead="One four-step cycle in every module, so habits form and progress can be measured." />
        <div className="mt-12">
          <CycleRing steps={c.cycle} />
        </div>
        <p className="label-mono mt-16 mb-4 text-muted-foreground">12 competencies · management, engineering, law and liberal arts</p>
        <Marquee items={c.competencies} label="Competencies" />
      </Section>

      <Section id="workshops" className="relative isolate">
        <GlowBackdrop className="opacity-60" />
        <SectionHeader index={2} kicker="Workshops" title="Workshops and arenas" lead="Expert-led sessions, paired with formats where students compete." />
        <BentoGrid className="mt-10">
          <BentoTile size="large" tone="solid" className="bg-card p-0 ring-1 ring-border sm:p-0">
            {main.image && <ParallaxImage src={main.image} alt="" sizes="(min-width: 1024px) 50vw, 100vw" className="min-h-56 flex-1" />}
            <div className="p-5 sm:p-6">
              <p className="label-mono text-muted-foreground">01 · Workshop</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{main.title}</h3>
              <p className="mt-1 text-muted-foreground">{main.body}</p>
            </div>
          </BentoTile>
          <BentoTile size="wide" tone="solid" className="bg-card p-0 ring-1 ring-border sm:p-0">
            <div className="grid h-full grid-cols-[1fr_1.1fr]">
              <div className="flex flex-col justify-end p-5 sm:p-6">
                <p className="label-mono text-muted-foreground">02 · Arena</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">{wide.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{wide.body}</p>
              </div>
              {wide.image && <ParallaxImage src={wide.image} alt="" sizes="(min-width: 1024px) 25vw, 50vw" className="h-full min-h-44" />}
            </div>
          </BentoTile>
          {small.map((w, i) => (
            <BentoTile key={w.title} tone={i === 0 ? "ink" : "accent"}>
              <p className="label-mono opacity-70">0{i + 3} · Arena</p>
              <h3 className="mt-auto text-xl leading-tight font-semibold tracking-tight">{w.title}</h3>
              <p className="mt-1 text-sm opacity-80">{w.body}</p>
            </BentoTile>
          ))}
        </BentoGrid>
      </Section>

      <Section id="assessment">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Radar dimensions={c.assessment.shortLabels} scores={c.assessment.sampleScores} note={c.assessment.sampleNote} />
          <div>
            <SectionHeader index={3} kicker="Assessment" title="Every student, seen" lead={c.assessment.body} />
            <ol className="mt-8 grid gap-x-6 sm:grid-cols-2">
              {c.assessment.dimensions.map((d, i) => (
                <li key={d} className="flex items-baseline gap-3 border-b border-foreground/15 py-2.5">
                  <span className="font-mono text-xs font-semibold text-violet">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-medium">{d}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section id="market-challenge" className="bg-college-deep text-background">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-[880/657] overflow-hidden rounded-3xl">
            <Image
              src="/images/immersion/market-challenge.jpg"
              alt="Students planning outdoors during the Real Delhi Market Challenge"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="label-mono flex items-center gap-2 text-background/75">
              <span className="rounded-md bg-background px-2 py-1 text-foreground">04</span>The flagship field simulation
            </p>
            <h2 className="mt-4 text-4xl leading-[0.98] text-balance sm:text-5xl">{c.marketChallenge.title}</h2>
            <p className="mt-3 text-lg text-background/80">{c.marketChallenge.body}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {c.marketChallenge.skills.map((skill) => (
                <li key={skill} className="label-mono rounded-full bg-background/10 px-3 py-2 ring-1 ring-background/20">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="evenings">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader
              index={5}
              kicker="Delhi"
              title="Evenings, Delhi and the finale"
              lead="Guided sightseeing across heritage, government and business landmarks, planned around your cohort's subject and days."
            />
            <ol className="mt-8 border-t border-foreground/15">
              {c.evenings.map((item, i) => (
                <li key={item.title} className="flex gap-4 border-b border-foreground/15 py-4">
                  <span className="font-mono text-xs font-semibold text-primary">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block font-semibold">{item.title}</span>
                    <span className="block text-sm text-muted-foreground">{item.body}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <ParallaxImage
            src="/images/immersion/evening.jpg"
            alt="Students at a live music evening and awards celebration"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-[880/657] rounded-3xl"
          />
        </div>
      </Section>

      <Section id="estimate" className="relative isolate">
        <GlowBackdrop className="opacity-60" />
        <SectionHeader
          index={6}
          kicker="Plan and cost"
          title="Plan your cohort"
          lead="Pick the length, set the number of students and see the price. Start with the 2-day core or extend to 7 days."
        />
        <div className="mt-10">
          <CohortPlanner rate={c.ratePerStudentPerDay} options={c.schedule} minCohort={c.minCohort} />
        </div>
      </Section>

      <Section id="included">
        <SectionHeader index={7} kicker="Included" title="Everything in one price" />
        <div className="mt-10 grid gap-12 md:grid-cols-2">
          <SpecList title="What is included" items={c.included} tone="primary" />
          <SpecList title="What students take home" items={c.outcomes} tone="violet" />
        </div>
      </Section>

      <Section id="after">
        <SectionHeader index={8} kicker="After" title="After the immersion" lead={c.pathwaysNote} />
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {c.pathways.map((item, i) => (
            <li key={item.title} className={cn("rounded-3xl p-7", i === 0 ? "bg-violet text-violet-foreground" : "bg-card ring-1 ring-border")}>
              <Check className="size-6" aria-hidden />
              <h3 className="mt-6 text-2xl font-semibold tracking-tight">{item.title}</h3>
              <p className={cn("mt-1", i === 0 ? "opacity-85" : "text-muted-foreground")}>{item.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="proposal">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeader
            index={9}
            kicker="Proposal"
            title="Request a tailored proposal"
            lead="Share your cohort details and we will send a custom itinerary and quote on WhatsApp."
          />
          <InquiryForm
            kind="college"
            heading="Hi InteractUp, we would like a proposal for the University Immersion Program."
            submitLabel="Send on WhatsApp"
            fields={[
              { name: "institution", label: "University or college", required: true, autoComplete: "organization", wide: true },
              { name: "coordinator", label: "Faculty or coordinator name", required: true, autoComplete: "name" },
              { name: "email", label: "Official email", type: "email", required: true, autoComplete: "email" },
              { name: "phone", label: "Phone or WhatsApp", type: "tel", required: true, autoComplete: "tel" },
              { name: "cohort", label: "Cohort size", type: "number", min: 20, required: true },
              { name: "month", label: "Preferred month", type: "month" },
              { name: "notes", label: "Anything else we should know", type: "textarea" },
            ]}
          />
        </div>
      </Section>

      <SectionRail sections={SECTIONS} />
    </>
  );
}
