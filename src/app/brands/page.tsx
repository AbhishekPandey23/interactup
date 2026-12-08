import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BentoGrid, BentoTile, GlowBackdrop } from "@/components/home/bento";
import { ScrollStatement } from "@/components/home/scroll-statement";
import { InquiryForm } from "@/components/site/inquiry-form";
import { pageNumber } from "@/components/site/nav-links";
import { NumberTag } from "@/components/site/number-tag";
import { Section, SectionHeader } from "@/components/site/section";
import { SectionRail } from "@/components/site/section-rail";
import { FactStrip, SplitIntro, StepTrack } from "@/components/site/story";
import { buttonVariants } from "@/components/ui/button";
import { brandsContent as c, galleryList, pageStories } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "For brands",
  description: c.lead,
};

const talks = galleryList.filter((item) => item.category === "talks" && item.type === "image");

const SECTIONS = [
  { id: "formats", label: "Formats" },
  { id: "speakers", label: "Speakers" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
];

/** Leader-talk posters fanned out like a hand of cards. */
function PosterFan() {
  const [a, b, d] = talks;
  return (
    <div aria-hidden className="relative mx-auto aspect-square w-full max-w-md">
      {[
        { item: a, cls: "left-[2%] top-[10%] w-[46%] -rotate-8" },
        { item: d, cls: "right-[2%] top-[6%] w-[44%] rotate-6" },
        { item: b, cls: "left-[26%] top-[18%] z-10 w-[50%] -rotate-1" },
      ].map(({ item, cls }) => (
        <div key={item.id} className={cn("absolute overflow-hidden rounded-2xl shadow-2xl ring-4 ring-card", cls)}>
          <Image src={item.src} alt="" width={item.width} height={item.height} sizes="14rem" className="h-auto w-full" priority />
        </div>
      ))}
      <NumberTag n={9} className="absolute right-[6%] bottom-[8%] z-20 h-12 min-w-14 text-lg" />
    </div>
  );
}

export default function BrandsPage() {
  const place = pageNumber("/brands");
  return (
    <>
      <SplitIntro
        place={place?.label}
        caption="For brands"
        title="Reach India's next leaders."
        pill="next leaders"
        lead={c.lead}
        actions={
          <>
            <a href="#contact" className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-full bg-brand px-6 text-base hover:bg-brand/90")}>
              Send your brief
            </a>
            <a href="#formats" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 rounded-full px-6 text-base")}>
              See the formats
            </a>
          </>
        }
        visual={<PosterFan />}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FactStrip
          facts={c.audience.map((a) => {
            const n = Number(a.value.replace(/[^\d]/g, ""));
            return { value: n, suffix: a.value.replace(/[\d,]/g, ""), label: a.label };
          })}
        />
      </div>

      <ScrollStatement label="Why partner" text={pageStories.brands.statement} highlight={pageStories.brands.highlight} />

      <Section id="formats" className="relative isolate">
        <GlowBackdrop className="opacity-60" />
        <SectionHeader index={1} kicker="Formats" title="Ways to partner" lead="Start with one event or plan a full season together." />
        <BentoGrid className="mt-10">
          {c.formats.map((item, i) => (
            <BentoTile
              key={item.title}
              size={i === 0 ? "large" : i === 3 ? "wide" : "small"}
              tone={i === 0 ? "solid" : i === 1 ? "ink" : i === 2 ? "accent" : "glass"}
              className={i === 0 ? "bg-brand text-background" : undefined}
            >
              <p className="label-mono opacity-70">{String(i + 1).padStart(2, "0")}</p>
              {i === 0 && (
                <div aria-hidden className="mt-6 flex -space-x-6">
                  {talks.slice(3, 6).map((t, k) => (
                    <div key={t.id} className={cn("w-[34%] overflow-hidden rounded-xl ring-4 ring-brand", k === 1 && "z-10 -translate-y-3")}>
                      <Image src={t.src} alt="" width={t.width} height={t.height} sizes="10rem" className="h-auto w-full" />
                    </div>
                  ))}
                </div>
              )}
              <h3 className={cn("mt-auto leading-tight font-semibold tracking-tight", i === 0 ? "pt-6 text-3xl" : "text-2xl")}>{item.title}</h3>
              <p className="mt-1 text-sm opacity-80">{item.body}</p>
            </BentoTile>
          ))}
        </BentoGrid>
      </Section>

      <Section id="speakers">
        <SectionHeader
          index={2}
          kicker="Speakers"
          title="Leaders who have spoken here"
          action={
            <Link href="/impact#gallery" className="label-mono text-primary hover:underline">
              See the full gallery →
            </Link>
          }
        />
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {talks.slice(0, 4).map((item, i) => (
            <li key={item.id} className={cn("overflow-hidden rounded-2xl bg-card ring-1 ring-border transition-transform hover:-rotate-1", i % 2 === 1 && "lg:translate-y-8")}>
              <Image src={item.src} alt={item.title} width={item.width} height={item.height} sizes="(min-width: 1024px) 25vw, 50vw" className="h-auto w-full" />
              <p className="p-3 text-sm font-medium">{item.title}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="process">
        <SectionHeader index={3} kicker="Process" title="Three steps to live" />
        <StepTrack steps={c.steps} className="mt-12" />
      </Section>

      <Section id="contact">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeader index={4} kicker="Contact" title="Send your brief" lead="Tell us who you want to reach. We reply on WhatsApp, usually within a few days." />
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

      <SectionRail sections={SECTIONS} />
    </>
  );
}
