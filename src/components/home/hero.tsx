import { homeContent, roleList, siteContent } from "@/lib/content";
import { HeroControls } from "./hero-controls";
import { HeroDial } from "./hero-dial";
import { HeroVisual } from "./hero-visual";
import { RotatingBadge } from "./rotating-badge";
import { Doodles } from "@/components/site/doodles";

/**
 * A centred headline on the drafting-table background, 3D speech-bubble stickers on both sides,
 * and a big dial rising from the bottom with the five journey steps. Scrolling turns the dial.
 */
export function Hero() {
  const { hero } = siteContent;
  const steps = homeContent.journey.chapters.map((c) => c.short);
  return (
    <section className="relative overflow-hidden">
      <HeroVisual layout="sides" media="(min-width: 1024px)" className="absolute inset-0 hidden lg:block" />
      <Doodles
        className="z-0"
        items={[
          { kind: "plane", tone: "violet", className: "left-[3%] top-[44%] hidden sm:block" },
          { kind: "sparkle", tone: "violet", className: "left-[22%] top-[60%] hidden lg:block" },
          { kind: "sparkle", tone: "primary", className: "right-[21%] top-[56%] hidden lg:block" },
          { kind: "plane", tone: "primary", flip: true, className: "right-[3%] top-[66%]" },
          { kind: "sparkle", tone: "primary", className: "right-[8%] top-[6%] lg:hidden" },
        ]}
      />

      <div className="pointer-events-none relative z-10 mx-auto max-w-4xl px-4 pt-12 text-center sm:px-6 lg:pt-20">
        <p className="label-mono text-muted-foreground">{hero.caption}</p>
        <h1 className="mt-5 text-[3.25rem] leading-[0.95] text-balance sm:text-7xl lg:text-[6.5rem] lg:leading-[0.92]">
          {hero.headline.lead}{" "}
          <span className="inline-block rounded-full bg-violet px-[0.22em] pb-[0.06em] text-violet-foreground">{hero.headline.pill}</span>.
          <span className="block text-primary">{hero.headline.line2}</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-pretty text-muted-foreground">{hero.lead}</p>
        <HeroControls roles={roleList} label={homeContent.heroSwitch.label} scrollLabel="Scroll" scrollHref="#journey" />
      </div>

      <HeroVisual layout="cluster" media="(max-width: 1023.98px)" hint={hero.sceneHint} className="mx-auto mt-6 aspect-[4/3] w-full max-w-md lg:hidden" />

      <div className="relative mt-4 lg:-mt-20">
        <RotatingBadge text={hero.badge.repeat(2)} className="absolute top-[18%] left-[14%] z-10 hidden md:grid" />
        <HeroDial labels={steps} />
      </div>
    </section>
  );
}
