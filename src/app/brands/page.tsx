import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { InquiryForm } from "@/components/site/inquiry-form";
import { PageIntro } from "@/components/site/page-intro";
import { Section, SectionHeader } from "@/components/site/section";
import { buttonVariants } from "@/components/ui/button";
import { brandsContent as c, galleryList } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "For brands",
  description: c.lead,
};

const pastTalks = galleryList.filter((item) => item.category === "talks" && item.type === "image").slice(0, 4);

export default function BrandsPage() {
  return (
    <>
      <PageIntro title="Reach India's next leaders" lead={c.lead}>
        <a href="#contact" className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-full bg-brand px-6 text-base hover:bg-brand/90")}>
          Send your brief
        </a>
        <a href="#formats" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 rounded-full px-6 text-base")}>
          See partnership formats
        </a>
      </PageIntro>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <dl className="grid grid-cols-3 gap-3">
          {c.audience.map((item) => (
            <div key={item.label} className="flex flex-col rounded-2xl border border-border bg-card p-4 sm:p-5">
              <dt className="text-sm text-muted-foreground">{item.label}</dt>
              <dd className="order-first font-heading text-3xl font-bold text-brand sm:text-4xl">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Section id="formats">
        <SectionHeader title="Ways to partner" lead="Start with one event or plan a full season together." />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {c.formats.map((item) => (
            <li key={item.title} className="rounded-2xl border border-border bg-card p-6">
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="bg-secondary/60">
        <SectionHeader
          title="Leaders who have spoken here"
          lead="Recent talks hosted for the community."
          action={
            <Link href="/impact#gallery" className="text-sm font-semibold text-primary hover:underline">
              See the full gallery
            </Link>
          }
        />
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {pastTalks.map((item) => (
            <li key={item.id} className="overflow-hidden rounded-2xl bg-card ring-1 ring-border">
              <Image src={item.src} alt={item.title} width={item.width} height={item.height} sizes="(min-width: 1024px) 25vw, 50vw" className="h-auto w-full" />
              <p className="p-3 text-sm font-medium">{item.title}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeader title="How it works" />
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {c.steps.map((step, index) => (
            <li key={step.title} className="rounded-2xl border border-border bg-card p-6">
              <span className="grid size-9 place-items-center rounded-full bg-brand-soft text-sm font-bold text-brand-soft-foreground">{index + 1}</span>
              <h3 className="mt-3 font-semibold">{step.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="contact" className="bg-secondary/60">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeader title="Send your brief" lead="Tell us who you want to reach. We reply on WhatsApp, usually within a few days." />
          <InquiryForm
            kind="brand"
            heading="Hi InteractUp, we would like to partner with you."
            submitLabel="Send on WhatsApp"
            fields={[
              { name: "company", label: "Company or brand", required: true, autoComplete: "organization" },
              { name: "name", label: "Your name", required: true, autoComplete: "name" },
              { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email" },
              { name: "phone", label: "Phone or WhatsApp", type: "tel", autoComplete: "tel" },
              { name: "goal", label: "What would you like to do together?", type: "textarea", required: true },
            ]}
          />
        </div>
      </Section>
    </>
  );
}
