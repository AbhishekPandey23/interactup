import type { Metadata } from "next";
import { BentoGrid, BentoTile, GlowBackdrop } from "@/components/home/bento";
import { JourneyVisual } from "@/components/home/journey-visuals";
import { ScrollStatement } from "@/components/home/scroll-statement";
import { InquiryForm } from "@/components/site/inquiry-form";
import { pageNumber } from "@/components/site/nav-links";
import { Section, SectionHeader } from "@/components/site/section";
import { SectionRail } from "@/components/site/section-rail";
import { SpecList, SplitIntro, StepTrack } from "@/components/site/story";
import { buttonVariants } from "@/components/ui/button";
import { pageStories, volunteerContent as c } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Volunteer: National Core Committee",
  description: c.lead,
};

const SECTIONS = [
  { id: "roles", label: "Roles" },
  { id: "benefits", label: "Benefits" },
  { id: "apply", label: "Apply" },
];

export default function VolunteerPage() {
  const place = pageNumber("/volunteer");
  return (
    <>
      <SplitIntro
        place={place?.label}
        caption="Volunteer · National Core Committee"
        title="Run it with us."
        pill="with us"
        lead={c.lead}
        actions={
          <a href="#apply" className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-full px-6 text-base")}>
            Apply to volunteer
          </a>
        }
        visual={
          <div aria-hidden className="flex justify-center">
            <JourneyVisual id="lead" />
          </div>
        }
      />

      <ScrollStatement label="Why volunteer" text={pageStories.volunteer.statement} highlight={pageStories.volunteer.highlight} />

      <Section id="roles" className="relative isolate">
        <GlowBackdrop className="opacity-60" />
        <SectionHeader index={1} kicker="Roles" title="Where you can help" />
        <BentoGrid className="mt-10">
          {c.roles.map((role, i) => (
            <BentoTile key={role.title} size={i === 0 ? "large" : i === 3 ? "wide" : "small"} tone={i === 0 ? "ink" : i === 3 ? "accent" : "glass"}>
              <p className="label-mono opacity-70">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-auto text-2xl leading-tight font-semibold tracking-tight">{role.title}</h3>
              <p className="mt-1 text-sm opacity-80">{role.body}</p>
            </BentoTile>
          ))}
        </BentoGrid>
      </Section>

      <Section id="benefits">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <SectionHeader index={2} kicker="Benefits" title="What every tenure gives you" lead="Earned through real work, documented so you can show it." />
            <SpecList className="mt-8" items={c.benefits} tone="violet" />
          </div>
          <div className="relative overflow-hidden rounded-[2rem] bg-violet p-8 text-violet-foreground">
            <p className="label-mono opacity-80">Your tenure, on paper</p>
            <p className="mt-6 font-heading text-4xl leading-[1] font-semibold tracking-[-0.04em] sm:text-5xl">Offer letter. Certificate. Recommendation.</p>
            <p className="mt-4 max-w-sm opacity-85">Three documents you can show colleges and employers, each tied to the work you actually did.</p>
          </div>
        </div>
      </Section>

      <Section id="apply">
        <SectionHeader index={3} kicker="Apply" title="Three steps to join" />
        <StepTrack steps={c.steps} className="mt-12" />
        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="label-mono text-muted-foreground">Step 01 · Send your interest</p>
            <p className="mt-3 text-3xl leading-tight font-semibold tracking-tight">Takes a minute. Opens WhatsApp with your details ready.</p>
          </div>
          <InquiryForm
            kind="volunteer"
            heading="Hi InteractUp! I want to volunteer and become a Core Committee member. Is there space, and how does Round 1 work?"
            fields={[
              { name: "name", label: "Your name", required: true, autoComplete: "name" },
              { name: "city", label: "City", required: true, autoComplete: "address-level2" },
              { name: "college", label: "College or workplace", required: true, autoComplete: "organization", wide: true },
              { name: "help", label: "Where would you like to help?", type: "textarea", placeholder: "Events, chapters, design, operations, or something else" },
            ]}
          />
        </div>
      </Section>

      <SectionRail sections={SECTIONS} />
    </>
  );
}
