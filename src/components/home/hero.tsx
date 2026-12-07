import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { siteContent } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -right-24 size-[28rem] rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-24 size-[26rem] rounded-full bg-indigo-400/20 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-6xl px-4 pt-16 pb-12 sm:px-6 sm:pt-24 sm:pb-16">
        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
          <Sparkles className="size-3.5 text-primary" />
          14+ active initiatives, 100% free
        </p>
        <h1 className="mt-6 max-w-3xl text-5xl leading-[1.02] font-bold sm:text-7xl">
          Find your voice.
          <br />
          <span className="text-primary">Find your people.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">{siteContent.description}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="#paths" className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-full px-6 text-base")}>
            Choose your path <ArrowRight data-icon="inline-end" />
          </Link>
          <Link
            href="/guide"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 rounded-full px-6 text-base")}
          >
            Ask the AI Guide
          </Link>
        </div>
        <p className="mt-10 max-w-md text-sm italic text-muted-foreground">&ldquo;{siteContent.tagline}&rdquo;</p>
      </div>
    </section>
  );
}
