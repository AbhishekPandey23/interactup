import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { CostBadge } from "@/components/initiatives/initiative-card";
import { ChapterLabel } from "@/components/site/number-tag";
import { PageIntro } from "@/components/site/page-intro";
import { Section } from "@/components/site/section";
import { SmartLink } from "@/components/site/smart-link";
import { categoryLabel, categoryOrder, initiativeList, siteContent } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Join: every form and link",
  description: "Every InteractUp registration form, WhatsApp group and partner link in one place.",
};

const rowClass = "group flex items-center gap-4 border-b border-foreground/15 py-4 transition-colors hover:text-primary";

export default function JoinPage() {
  const groups = categoryOrder
    .map((category) => ({ category, items: initiativeList.filter((item) => item.category === category) }))
    .filter((g) => g.items.length > 0)
    // Running number across all groups, so every link has its own "01", "02"...
    .map((g, i, all) => ({ ...g, start: all.slice(0, i).reduce((sum, prev) => sum + prev.items.length, 0) }));

  return (
    <>
      <PageIntro
        path="/join"
        caption="Every form and link"
        title="Join InteractUp."
        pill="InteractUp"
        lead="Every form, group and partner link in one place. Most people start with the WhatsApp community, which is free."
      >
        <Link href="/guide" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 rounded-full px-6 text-base")}>
          Help me choose
        </Link>
      </PageIntro>

      {/* The one link most people need, as a big ticket */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SmartLink
          href={siteContent.links.whatsappCommunity}
          className="group relative flex flex-col gap-6 overflow-hidden rounded-[2rem] bg-brand p-7 text-background transition-shadow hover:shadow-2xl sm:flex-row sm:items-center sm:justify-between sm:p-10"
        >
          <span>
            <span className="label-mono text-background/70">Start here · free</span>
            <span className="mt-3 block font-heading text-4xl leading-[0.98] font-semibold tracking-[-0.04em] sm:text-5xl">
              The InteractUp WhatsApp community
            </span>
            <span className="mt-2 block text-background/80">Debates, news and every new opportunity land here first.</span>
          </span>
          <span className="inline-flex h-12 shrink-0 items-center gap-2 self-start rounded-full bg-background px-6 font-semibold text-foreground sm:self-auto">
            Join now <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </span>
        </SmartLink>
      </div>

      <Section>
        <div className="grid gap-x-12 gap-y-14 md:grid-cols-2">
          {groups.map(({ category, items, start }, g) => (
            <section key={category} aria-labelledby={`join-${category}`}>
              <ChapterLabel tag={String(g + 1).padStart(2, "0")} label={`${items.length} ${items.length === 1 ? "link" : "links"}`} />
              <h2 id={`join-${category}`} className="mt-3 text-3xl leading-tight">
                {categoryLabel[category]}
              </h2>
              <ul className="mt-4 border-t border-foreground/15">
                {items.map((item, k) => {
                  const n = start + k + 1;
                  return (
                    <li key={item.id}>
                      <SmartLink href={item.applyUrl} className={rowClass}>
                        <span className="font-mono text-xs font-semibold text-primary">{String(n).padStart(2, "0")}</span>
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-2">
                            <span className="text-lg font-medium tracking-tight">{item.name}</span>
                            <CostBadge item={item} />
                          </span>
                          <span className="block text-sm text-muted-foreground">{item.applyLabel}</span>
                        </span>
                        <ArrowUpRight className="size-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                      </SmartLink>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
          <section aria-labelledby="join-partners">
            <ChapterLabel tag={String(groups.length + 1).padStart(2, "0")} label="3 links" />
            <h2 id="join-partners" className="mt-3 text-3xl leading-tight">
              Partners and team
            </h2>
            <ul className="mt-4 border-t border-foreground/15">
              {[
                { href: "/brands#contact", label: "Brand partnerships", note: "Send a brief" },
                { href: "/founders", label: "Founders", note: "Pitch deck and launchpad" },
                { href: "/contact", label: "Anything else", note: "Message the team" },
              ].map((link, i) => (
                <li key={link.href}>
                  <Link href={link.href} className={rowClass}>
                    <span className="font-mono text-xs font-semibold text-violet">{String(i + 1).padStart(2, "0")}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-medium tracking-tight">{link.label}</span>
                      <span className="block text-sm text-muted-foreground">{link.note}</span>
                    </span>
                    <ArrowUpRight className="size-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </Section>
    </>
  );
}
