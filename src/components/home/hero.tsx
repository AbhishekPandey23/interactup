import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { siteContent } from "@/lib/content";
import { cn } from "@/lib/utils";
import { HeroVisual } from "./hero-visual";

export function Hero() {
  const { hero } = siteContent;
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-4 px-4 pt-10 pb-10 sm:px-6 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pt-14 lg:pb-16">
        <div className="relative z-10">
          <h1 className="text-5xl leading-[0.98] font-bold text-balance sm:text-7xl lg:text-[4.25rem]">
            {hero.headline[0]}
            <span className="block text-primary">{hero.headline[1]}</span>
          </h1>
          <p className="mt-5 max-w-md text-lg text-pretty text-muted-foreground">{hero.lead}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="#paths" className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-full px-6 text-base")}>
              Choose your path <ArrowRight data-icon="inline-end" aria-hidden />
            </Link>
            <Link
              href="/guide"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 rounded-full px-6 text-base")}
            >
              Find your circle
            </Link>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-muted-foreground">
            {hero.proof.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span aria-hidden className="size-1.5 rounded-full bg-primary" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <HeroVisual hint={hero.sceneHint} className="mx-auto aspect-square w-full max-w-[22rem] sm:max-w-md lg:max-w-none" />
      </div>
    </section>
  );
}
