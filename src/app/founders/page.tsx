import type { Metadata } from "next";
import Image from "next/image";
import { InitiativeCard } from "@/components/initiatives/initiative-card";
import { PageIntro } from "@/components/site/page-intro";
import { Section, SectionHeader } from "@/components/site/section";
import { SmartLink } from "@/components/site/smart-link";
import { buttonVariants } from "@/components/ui/button";
import { foundersContent as c, getInitiatives, siteContent, whatsappMessageLink } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "For founders",
  description: c.lead,
};

const joinGroupLink = whatsappMessageLink("Hi! I'm interested in joining the InteractUp Startup Launchpad.");

export default function FoundersPage() {
  return (
    <>
      <PageIntro title="Build with people who show up" lead={c.lead}>
        <SmartLink
          href={siteContent.links.pitchDeckForm}
          className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-full bg-founder px-6 text-base text-background hover:bg-founder/90")}
        >
          Submit your pitch deck
        </SmartLink>
        <SmartLink href={joinGroupLink} className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 rounded-full px-6 text-base")}>
          Ask about the launchpad
        </SmartLink>
      </PageIntro>

      <Section innerClassName="pt-6 sm:pt-8">
        <div className="grid items-center gap-10 rounded-3xl bg-founder-soft p-6 sm:p-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-founder sm:text-4xl">{c.launchpad.title}</h2>
            <p className="mt-3 text-founder-soft-foreground">{c.launchpad.body}</p>
            <ul className="mt-6 grid gap-4">
              {c.launchpad.points.map((point) => (
                <li key={point.title}>
                  <h3 className="font-semibold text-founder">{point.title}</h3>
                  <p className="text-sm text-founder-soft-foreground">{point.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[880/657] overflow-hidden rounded-2xl">
            <Image
              src="/images/immersion/mind-games.jpg"
              alt="A small team working through a strategy brief together"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeader title="Programmes for builders" lead="Mix and match. Most founders start with the launchpad and one learning circle." />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {getInitiatives(c.initiativeIds).map((item) => (
            <li key={item.id}>
              <InitiativeCard item={item} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
