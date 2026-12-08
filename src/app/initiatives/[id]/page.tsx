import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { CostBadge, InitiativeCard } from "@/components/initiatives/initiative-card";
import { NumberTag } from "@/components/site/number-tag";
import { SmartLink } from "@/components/site/smart-link";
import { SpecList } from "@/components/site/story";
import { categoryLabel, getInitiative, initiativeList } from "@/lib/content";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return initiativeList.map((item) => ({ id: item.id }));
}

export async function generateMetadata({ params }: PageProps<"/initiatives/[id]">): Promise<Metadata> {
  const { id } = await params;
  const item = getInitiative(id);
  if (!item) return { title: "Initiative not found" };
  return { title: item.name, description: item.summary };
}

export default async function InitiativePage({ params }: PageProps<"/initiatives/[id]">) {
  const { id } = await params;
  const item = getInitiative(id);
  if (!item) notFound();

  const index = initiativeList.findIndex((i) => i.id === item.id);
  const related = initiativeList.filter((other) => other.category === item.category && other.id !== item.id).slice(0, 3);

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <Link
          href={`/initiatives?category=${item.category}`}
          className="label-mono inline-flex items-center gap-1 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden /> {categoryLabel[item.category]} · ({String(index + 1).padStart(2, "0")}/{initiativeList.length})
        </Link>
      </div>

      <article className="mx-auto grid max-w-6xl gap-12 px-4 pt-6 pb-16 sm:px-6 lg:grid-cols-[1fr_22rem]">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <NumberTag n={index + 1} />
            <span className="label-mono rounded-md bg-foreground px-2 py-1 text-background">{categoryLabel[item.category]}</span>
            <CostBadge item={item} />
          </div>
          <h1 className="mt-6 text-5xl leading-[0.95] text-balance sm:text-7xl">
            <ViewTransition name={`initiative-${item.id}`} share="morph" default="none">
              <span className="inline-block">{item.name}</span>
            </ViewTransition>
          </h1>
          <p className="mt-6 max-w-2xl text-xl text-pretty text-muted-foreground">{item.summary}</p>
          <p className="mt-5 max-w-2xl text-lg text-pretty">{item.details}</p>

          <SpecList className="mt-12 max-w-2xl" title="What you get" items={item.benefits} />
        </div>

        <aside aria-label="How to join" className="h-fit overflow-hidden rounded-[2rem] bg-foreground text-background lg:sticky lg:top-24">
          <dl className="grid gap-5 p-6">
            {[
              { label: "Format", value: item.format },
              { label: "Cost", value: item.costNote ?? item.cost },
              { label: "For", value: item.audience.join(", ") },
            ].map((row) => (
              <div key={row.label}>
                <dt className="label-mono text-background/60">{row.label}</dt>
                <dd className="mt-1 text-lg font-medium">{row.value}</dd>
              </div>
            ))}
          </dl>
          <div className="border-t border-dashed border-background/25 p-6">
            <SmartLink href={item.applyUrl} className={cn(buttonVariants({ size: "lg" }), "h-12 w-full rounded-full text-base")}>
              {item.applyLabel} <ArrowRight aria-hidden />
            </SmartLink>
            <Link href="/guide" className="label-mono mt-4 block text-center text-background/70 hover:text-background">
              Not sure? Take the 3-question quiz
            </Link>
          </div>
        </aside>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <p className="label-mono text-muted-foreground">Related</p>
            <h2 id="related" className="mt-2 text-4xl leading-[0.98] sm:text-5xl">
              More in {categoryLabel[item.category].toLowerCase()}
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((other) => (
                <li key={other.id}>
                  <InitiativeCard item={other} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
