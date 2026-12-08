import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { CostBadge, InitiativeCard } from "@/components/initiatives/initiative-card";
import { SmartLink } from "@/components/site/smart-link";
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

  const related = initiativeList.filter((other) => other.category === item.category && other.id !== item.id).slice(0, 3);

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        <Link
          href={`/initiatives?category=${item.category}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden /> {categoryLabel[item.category]} initiatives
        </Link>
      </div>

      <article className="mx-auto grid max-w-6xl gap-10 px-4 pt-6 pb-16 sm:px-6 lg:grid-cols-[1fr_22rem]">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{categoryLabel[item.category]}</Badge>
            <CostBadge item={item} />
          </div>
          <h1 className="mt-4 text-4xl font-bold text-balance sm:text-5xl">{item.name}</h1>
          <p className="mt-4 max-w-2xl text-lg text-pretty text-muted-foreground">{item.summary}</p>
          <p className="mt-6 max-w-2xl text-pretty">{item.details}</p>

          <h2 className="mt-10 text-2xl font-bold">What you get</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {item.benefits.map((benefit) => (
              <li key={benefit} className="flex gap-3 rounded-2xl bg-muted p-4">
                <Check className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside aria-label="How to join" className="h-fit rounded-3xl border border-border bg-card p-6 lg:sticky lg:top-24">
          <dl className="grid gap-4 text-sm">
            <div>
              <dt className="text-muted-foreground">Format</dt>
              <dd className="mt-0.5 font-medium">{item.format}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Cost</dt>
              <dd className="mt-0.5 font-medium">{item.costNote ?? item.cost}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">For</dt>
              <dd className="mt-0.5 font-medium">{item.audience.join(", ")}</dd>
            </div>
          </dl>
          <SmartLink
            href={item.applyUrl}
            className={cn(buttonVariants({ size: "lg" }), "mt-6 h-12 w-full rounded-full text-base")}
          >
            {item.applyLabel} <ArrowRight data-icon="inline-end" aria-hidden />
          </SmartLink>
          <Link href="/guide" className="mt-3 block text-center text-sm font-medium text-muted-foreground hover:text-foreground">
            Compare with other initiatives
          </Link>
        </aside>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related" className="border-t border-border bg-secondary/50">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <h2 id="related" className="text-2xl font-bold sm:text-3xl">
              More in {categoryLabel[item.category].toLowerCase()}
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
