import Image from "next/image";
import { CountUp } from "@/components/motion/count-up";
import { ParallaxImage } from "@/components/motion/parallax-image";
import { Section, SectionHeader } from "@/components/site/section";
import { categoryLabel, categoryOrder, eventList, galleryList, homeContent, initiativeList, siteContent } from "@/lib/content";
import { cn } from "@/lib/utils";
import { BentoGrid, BentoTile, GlowBackdrop, TileText } from "./bento";

const WAVE = [0.35, 0.6, 0.9, 0.5, 0.75, 1, 0.45, 0.8, 0.55, 0.95, 0.4, 0.7, 0.3, 0.85, 0.6, 1, 0.5, 0.75, 0.4, 0.9, 0.55, 0.65, 0.35, 0.8];

export function StoryBento() {
  const s = homeContent.story;
  const members = siteContent.stats[0];
  const campuses = siteContent.stats[2];
  const posters = galleryList.filter((item) => item.category === "talks" && item.type === "image").slice(0, 3);
  const categories = categoryOrder.filter((c) => initiativeList.some((i) => i.category === c)).slice(0, 5);

  return (
    <Section id="inside" className="relative isolate">
      <GlowBackdrop />
      <SectionHeader animated title={s.title} lead={s.lead} />
      <BentoGrid className="mt-8">
        {/* 2x2: the speaker booth, shown as a working scorecard */}
        <BentoTile href="/speak" size="large" tone="ink" label={`${s.speak.title}: try the speaker booth`}>
          <TileText title={s.speak.title} body={s.speak.body} className="max-w-xs" />
          <div className="mt-6 flex flex-1 flex-col justify-end gap-4">
            <div className="rounded-2xl bg-background/10 p-4">
              <p className="text-xs opacity-70">Your topic</p>
              <p className="mt-1 font-heading text-lg leading-snug font-semibold text-balance">{s.speak.topic}</p>
              <div aria-hidden className="mt-4 flex h-14 items-center justify-between">
                {WAVE.map((h, i) => (
                  <span
                    key={i}
                    className="w-1 animate-voice-wave rounded-full bg-primary motion-reduce:animate-none sm:w-1.5"
                    style={{ height: `${h * 100}%`, animationDelay: `${(i % 7) * 0.12}s` }}
                  />
                ))}
              </div>
            </div>
            <dl className="grid grid-cols-3 gap-2" aria-label={s.speak.sampleNote}>
              {s.speak.sample.map((item) => (
                <div key={item.label} className="flex flex-col rounded-xl bg-background/10 p-3">
                  <dt className="text-xs opacity-70">{item.label}</dt>
                  <dd className="order-first font-heading text-lg font-bold sm:text-xl">{item.value}</dd>
                </div>
              ))}
            </dl>
            <p className="text-xs opacity-60">{s.speak.sampleNote}</p>
          </div>
        </BentoTile>

        {/* 1x1: members */}
        <BentoTile href="/impact" tone="accent" label={`${members.value}${members.suffix} ${s.members.body}: see our impact`}>
          <p className="mt-auto font-heading text-4xl leading-none font-bold sm:text-5xl lg:text-6xl">
            <CountUp value={members.value} suffix={members.suffix} />
          </p>
          <p className="mt-2 text-sm font-medium">{s.members.body}</p>
        </BentoTile>

        {/* 1x1: four seats per batch */}
        <BentoTile href="/initiatives/fluency-sessions" label={`${s.batch.title}: ${s.batch.body}`}>
          <div aria-hidden className="grid w-fit grid-cols-2 gap-2">
            {[0, 1, 2].map((i) => (
              <span key={i} className="size-9 rounded-full bg-primary/85 ring-4 ring-background/80 transition-transform duration-300 group-hover/tile:scale-105" />
            ))}
            <span className="grid size-9 place-items-center rounded-full border-2 border-dashed border-primary text-xs font-bold text-primary transition-transform duration-300 group-hover/tile:scale-110">
              you
            </span>
          </div>
          <TileText title={s.batch.title} body={s.batch.body} className="mt-auto pt-4" />
        </BentoTile>

        {/* 1x1: streak ladder */}
        <BentoTile href="/grow" tone="muted" label={`${s.streak.title}: see how streaks work`}>
          <div aria-hidden className="flex h-20 items-end gap-1.5">
            {["bg-bronze-soft", "bg-bronze-soft", "bg-silver-soft", "bg-silver-soft", "bg-gold-soft", "bg-gold-soft"].map((tone, i) => (
              <span
                key={i}
                className={cn("w-full origin-bottom rounded-md ring-1 ring-foreground/10 transition-transform duration-500 group-hover/tile:scale-y-110", tone)}
                style={{ height: `${30 + i * 14}%`, transitionDelay: `${i * 40}ms` }}
              />
            ))}
          </div>
          <TileText title={s.streak.title} body={s.streak.body} className="mt-auto pt-4" />
        </BentoTile>

        {/* 1x1: the quiz */}
        <BentoTile href="/guide" label={`${s.quiz.title}: find your circle`}>
          <div aria-hidden className="grid gap-1.5">
            {s.quiz.options.map((option, i) => (
              <span
                key={option}
                className={cn(
                  "w-fit rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                  i === 1 ? "border-primary bg-accent text-accent-foreground" : "border-border group-hover/tile:border-foreground/30"
                )}
              >
                {option}
              </span>
            ))}
          </div>
          <TileText title={s.quiz.title} className="mt-auto pt-4" />
        </BentoTile>

        {/* 2x1: leader talk posters */}
        <BentoTile href="/impact#gallery" size="wide" label={`${s.talks.title}: see the gallery`} className="flex-row items-end gap-4">
          <TileText title={s.talks.title} body={s.talks.body} className="w-2/5 shrink-0 self-start sm:self-end" />
          <div aria-hidden className="relative -mb-10 flex h-full min-h-36 flex-1 items-end justify-end">
            {posters.map((poster, i) => (
              <div
                key={poster.id}
                className={cn(
                  "absolute bottom-0 w-[40%] overflow-hidden rounded-xl shadow-lg ring-1 ring-border transition-transform duration-500",
                  i === 0 && "right-[56%] -rotate-2 group-hover/tile:-translate-x-2",
                  i === 1 && "right-[28%] z-10 group-hover/tile:-translate-y-2",
                  i === 2 && "right-0 group-hover/tile:translate-x-1"
                )}
              >
                <Image src={poster.src} alt="" width={poster.width} height={poster.height} sizes="(min-width: 1024px) 12vw, 25vw" className="h-auto w-full" />
              </div>
            ))}
          </div>
        </BentoTile>

        {/* 2x1: Connect Circle with a photo */}
        <BentoTile href="/initiatives/connect-circle" size="wide" label={`${s.circle.title}: Connect Circle`} className="p-0 sm:p-0">
          <div className="grid h-full grid-cols-[1fr_1.1fr]">
            <TileText title={s.circle.title} body={s.circle.body} className="self-end p-5 sm:p-6" />
            <ParallaxImage
              src="/images/immersion/workshop.jpg"
              alt=""
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="h-full min-h-44"
            />
          </div>
        </BentoTile>

        {/* 2x1: next events */}
        <BentoTile href="/events" size="wide" tone="muted" label={`${s.events.title}: see all events`}>
          <p className="font-heading text-xl font-bold sm:text-2xl">{s.events.title}</p>
          <ul className="mt-4 grid grid-cols-1 gap-2">
            {eventList.slice(0, 3).map((event) => (
              <li key={event.id} className="flex items-center justify-between gap-3 rounded-xl bg-background/70 px-3 py-2 text-sm ring-1 ring-background">
                <span className="min-w-0 truncate font-medium">{event.title}</span>
                <span className="shrink-0 text-xs text-muted-foreground">{event.kind}</span>
              </li>
            ))}
          </ul>
        </BentoTile>

        {/* 1x1: campuses */}
        <BentoTile href="/colleges" tone="college" label={`${campuses.value}${campuses.suffix} ${s.campuses.body}: for colleges`}>
          <p className="mt-auto font-heading text-4xl leading-none font-bold sm:text-5xl lg:text-6xl">
            <CountUp value={campuses.value} suffix={campuses.suffix} />
          </p>
          <p className="mt-2 text-sm font-medium">{s.campuses.body}</p>
        </BentoTile>

        {/* 1x1: all initiatives */}
        <BentoTile href="/initiatives" label={`${initiativeList.length} ${s.initiatives.title}: browse all`}>
          <div aria-hidden className="flex flex-wrap gap-1.5">
            {categories.map((c) => (
              <span key={c} className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium">
                {categoryLabel[c]}
              </span>
            ))}
          </div>
          <TileText title={`${initiativeList.length} ${s.initiatives.title}`} body={s.initiatives.body} className="mt-auto pt-4" />
        </BentoTile>
      </BentoGrid>
    </Section>
  );
}
