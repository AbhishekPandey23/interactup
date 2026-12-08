import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { CostEstimator } from "@/components/colleges/cost-estimator";
import { InquiryForm } from "@/components/site/inquiry-form";
import { Section, SectionHeader } from "@/components/site/section";
import { immersionContent as c } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "For colleges: University Immersion Program",
  description: c.lead,
};

export default function CollegesPage() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-12 pb-10 sm:px-6 sm:pt-16 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold text-college">For deans, IQAC and placement cells</p>
          <h1 className="mt-2 text-4xl font-bold text-balance sm:text-5xl">Where classroom theory meets the real world</h1>
          <p className="mt-4 text-lg text-pretty text-muted-foreground">{c.lead}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#proposal" className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-full bg-college px-6 text-base hover:bg-college/90")}>
              Request a proposal
            </a>
            <a href="#estimate" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 rounded-full px-6 text-base")}>
              Estimate the cost
            </a>
          </div>
        </div>
        <div className="relative aspect-[880/657] overflow-hidden rounded-3xl">
          <Image
            src="/images/immersion/pitch.jpg"
            alt="A student presenting a business pitch on stage"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {c.facts.map((fact) => (
            <div key={fact.label} className="flex flex-col rounded-2xl border border-border bg-card p-4">
              <dt className="text-sm text-muted-foreground">{fact.label}</dt>
              <dd className="mt-1 font-semibold">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Section id="approach">
        <SectionHeader
          title="How students learn"
          lead="Every module runs the same four-step cycle, so habits form and progress can be measured."
        />
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.cycle.map((step, index) => (
            <li key={step.title} className="rounded-2xl border border-border bg-card p-5">
              <span className="grid size-9 place-items-center rounded-full bg-college-soft text-sm font-bold text-college-soft-foreground">
                {index + 1}
              </span>
              <h3 className="mt-3 font-semibold">{step.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
        <h3 className="mt-12 text-xl font-semibold">Twelve competencies, for management, engineering, law and liberal arts cohorts</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {c.competencies.map((item) => (
            <li key={item} className="rounded-full bg-muted px-3 py-1.5 text-sm">
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="workshops" className="bg-secondary/60">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionHeader title="Workshops and performance arenas" lead="Expert-led sessions paired with competitive formats." />
            <div className="relative mt-8 aspect-[880/491] overflow-hidden rounded-3xl">
              <Image
                src="/images/immersion/workshop.jpg"
                alt="Students collaborating in a leadership workshop"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <ul className="grid content-start gap-4 sm:grid-cols-2">
            {c.workshops.map((item) => (
              <li key={item.title} className="rounded-2xl bg-card p-5 ring-1 ring-border">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="assessment">
        <SectionHeader title="How each student is assessed" lead={c.assessment.body} />
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {c.assessment.dimensions.map((dimension) => (
            <li key={dimension} className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4">
              <Check className="mt-0.5 size-5 shrink-0 text-college" aria-hidden />
              <span className="font-medium">{dimension}</span>
            </li>
          ))}
        </ul>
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
            <p className="text-sm font-semibold text-background/80">The flagship field simulation</p>
            <h2 className="mt-2 text-3xl font-bold text-balance sm:text-4xl">{c.marketChallenge.title}</h2>
            <p className="mt-3 text-background/80">{c.marketChallenge.body}</p>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {c.marketChallenge.skills.map((skill) => (
                <li key={skill} className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 size-4 shrink-0 text-background/80" aria-hidden /> {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="evenings">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader title="Evenings, Delhi and the finale" lead="Guided sightseeing across heritage, government and business landmarks, planned around your cohort's subject and days." />
            <ul className="mt-6 grid gap-4">
              {c.evenings.map((item) => (
                <li key={item.title}>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[880/657] overflow-hidden rounded-3xl">
            <Image
              src="/images/immersion/evening.jpg"
              alt="Students at a live music evening and awards celebration"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      <Section id="schedule" className="bg-secondary/60">
        <SectionHeader title="Pick the length that fits" lead="Start with the 2-day core, or extend up to 7 days." />
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {c.schedule.map((option) => (
            <li key={option.title} className="rounded-2xl bg-card p-6 ring-1 ring-border">
              <p className="font-heading text-3xl font-bold text-college">{option.days}</p>
              <h3 className="mt-1 font-semibold">{option.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{option.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="estimate">
        <SectionHeader title="Estimate your cohort's cost" lead="All inclusive, from ₹3,000 per student per day." />
        <div className="mt-8">
          <CostEstimator rate={c.ratePerStudentPerDay} dayOptions={c.dayOptions} minCohort={c.minCohort} />
        </div>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="text-xl font-semibold">What is included</h3>
            <ul className="mt-4 grid gap-2">
              {c.included.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-0.5 size-5 shrink-0 text-success" aria-hidden /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold">What students take home</h3>
            <ul className="mt-4 grid gap-2">
              {c.outcomes.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-0.5 size-5 shrink-0 text-college" aria-hidden /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="after" className="bg-secondary/60">
        <SectionHeader title="After the immersion" lead={c.pathwaysNote} />
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {c.pathways.map((item) => (
            <li key={item.title} className="rounded-2xl bg-card p-6 ring-1 ring-border">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-1 text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="proposal">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeader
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
    </>
  );
}
