"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowRight, Award, CalendarDays, MessageCircle, Mic, Sparkles, Users } from "lucide-react";
import { PaperPlane } from "@/components/site/doodles";
import type { HomeContent } from "@/content/types";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const ICONS = [
  { icon: Mic, className: "top-[8%] left-[4%] -rotate-12" },
  { icon: Award, className: "top-[4%] left-[44%] rotate-6" },
  { icon: Users, className: "bottom-[24%] left-[42%] -rotate-6" },
  { icon: CalendarDays, className: "bottom-[30%] right-[30%] rotate-12" },
  { icon: Sparkles, className: "top-[12%] right-[38%] rotate-3" },
];

/**
 * The closing call to join, as a dark stage: a big two-line headline, floating tiles of what happens inside,
 * a tilted photo, a frosted card with the WhatsApp button, and a drawn curve. Tiles drift as you scroll.
 */
export function JoinDrop({ content, href }: { content: HomeContent["joinDrop"]; href: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>("[data-float]", ref.current).forEach((el, i) => {
        gsap.to(el, { y: -10 - (i % 3) * 4, duration: 2.4 + i * 0.3, ease: "iu.inOut", yoyo: true, repeat: -1 });
        gsap.fromTo(
          el,
          { yPercent: 40 + i * 10 },
          { yPercent: -40 - i * 10, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 1 } }
        );
      });
      gsap.fromTo(
        "[data-photo]",
        { rotation: 2, yPercent: 8 },
        { rotation: -4, yPercent: -8, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 1 } }
      );
    },
    { scope: ref }
  );

  return (
    <section aria-labelledby="join-drop" className="px-2 sm:px-4">
      <div ref={ref} className="relative isolate overflow-hidden rounded-[2.5rem] bg-foreground px-6 py-16 text-background sm:px-12 sm:py-24">
        {/* Rings in the background */}
        <div aria-hidden className="pointer-events-none absolute -bottom-[40%] left-1/2 -z-10 size-[64rem] -translate-x-1/2 rounded-full border border-dashed border-background/15" />
        <div aria-hidden className="pointer-events-none absolute -bottom-[25%] left-1/2 -z-10 size-[44rem] -translate-x-1/2 rounded-full border border-background/10" />

        {/* Floating tiles of what happens inside */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 hidden md:block">
          {ICONS.map(({ icon: Icon, className }, i) => (
            <div key={i} data-float className={cn("absolute grid size-16 place-items-center rounded-2xl bg-background/8 ring-1 ring-background/15 backdrop-blur-sm", className)}>
              <Icon className="size-7 text-background/85" />
            </div>
          ))}
          <svg viewBox="0 0 220 160" className="absolute right-[4%] bottom-[8%] w-52 overflow-visible">
            <path d="M10 150 C 90 150, 120 20, 200 12" fill="none" className="stroke-background/40" strokeWidth={1.5} />
            <line x1={10} y1={150} x2={70} y2={140} className="stroke-background/40" strokeWidth={1} />
            <line x1={200} y1={12} x2={150} y2={14} className="stroke-background/40" strokeWidth={1} />
            <rect x={3} y={143} width={14} height={14} className="fill-foreground stroke-background/60" strokeWidth={1.5} />
            <rect x={193} y={5} width={14} height={14} className="fill-violet" />
            <circle cx={70} cy={140} r={4} className="fill-foreground stroke-background/60" />
            <circle cx={150} cy={14} r={4} className="fill-foreground stroke-background/60" />
          </svg>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <h2 id="join-drop" className="text-6xl leading-[0.92] sm:text-8xl">
              {content.title[0]} <span className="text-primary">{content.title[1]}</span>
            </h2>
            <p className="mt-6 max-w-md text-lg text-background/75">{content.lead}</p>

            {/* The frosted card with the one action */}
            <div className="mt-10 max-w-md rounded-[1.75rem] bg-background/10 p-6 ring-1 ring-background/20 backdrop-blur-xl">
              <p className="text-xl font-medium tracking-tight">{content.card.title}</p>
              <p className="mt-1 text-sm text-background/75">{content.card.body}</p>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex h-14 items-center justify-between rounded-full bg-background/10 py-2 pr-2 pl-5 ring-1 ring-background/20 transition-colors hover:bg-background/15"
              >
                <span className="flex items-center gap-2 text-background/85">
                  <MessageCircle className="size-4" aria-hidden /> {content.card.cta}
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
                <span className="grid size-10 place-items-center rounded-full bg-primary text-primary-foreground">
                  <ArrowRight className="size-4" aria-hidden />
                </span>
              </a>
            </div>
            <p className="label-mono mt-6 text-background/60">{content.note}</p>
            <PaperPlane tone="violet" className="pointer-events-none absolute -right-2 bottom-24 hidden w-24 sm:block" />
          </div>

          <div aria-hidden className="relative mx-auto aspect-square w-full max-w-md">
            <div data-photo className="absolute inset-[6%] overflow-hidden rounded-[3rem] shadow-2xl">
              <Image src="/images/immersion/evening.jpg" alt="" fill sizes="(min-width: 1024px) 28rem, 80vw" className="object-cover" />
            </div>
            <div className="absolute -top-2 -right-2 grid size-24 rotate-12 place-items-center rounded-[1.75rem] bg-brand shadow-xl">
              <MessageCircle className="size-11 text-background" />
            </div>
            <PaperPlane tone="primary" flip className="absolute -bottom-2 left-0 w-24" />
          </div>
        </div>
      </div>
    </section>
  );
}
