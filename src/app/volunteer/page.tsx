import type { Metadata } from "next";
import { InquiryForm } from "@/components/site/inquiry-form";
import { PageIntro } from "@/components/site/page-intro";
import { Section, SectionHeader } from "@/components/site/section";
import { volunteerContent as c } from "@/lib/content";

export const metadata: Metadata = {
  title: "Volunteer: National Core Committee",
  description: c.lead,
};

export default function VolunteerPage() {
  return (
    <>
      <PageIntro title="Join the National Core Committee" lead={c.lead}>
        <a href="#apply" className="inline-flex h-12 items-center rounded-full bg-primary px-6 text-base font-medium text-primary-foreground hover:bg-primary/85">
          Apply to volunteer
        </a>
      </PageIntro>

      <Section innerClassName="pt-6 sm:pt-8">
        <SectionHeader title="Where you can help" />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.roles.map((role) => (
            <li key={role.title} className="rounded-2xl border border-border bg-card p-5">
              <h3 className="font-semibold">{role.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{role.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="bg-secondary/60">
        <SectionHeader title="What every tenure gives you" lead="Earned through real work, documented so you can show it." />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {c.benefits.map((benefit) => (
            <li key={benefit.title} className="rounded-2xl bg-card p-6 ring-1 ring-border">
              <h3 className="text-lg font-semibold">{benefit.title}</h3>
              <p className="mt-1 text-muted-foreground">{benefit.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="apply">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeader title="How to apply" />
            <ol className="mt-6 grid gap-5">
              {c.steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent text-sm font-bold text-accent-foreground">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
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
    </>
  );
}
