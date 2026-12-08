import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { CostBadge } from "@/components/initiatives/initiative-card";
import { PageIntro } from "@/components/site/page-intro";
import { Section } from "@/components/site/section";
import { SmartLink } from "@/components/site/smart-link";
import { categoryLabel, categoryOrder, initiativeList, siteContent } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Join: every form and link",
  description: "Every InteractUp registration form, WhatsApp group and partner link in one place.",
};

export default function JoinPage() {
  return (
    <>
      <PageIntro
        title="Join InteractUp"
        lead="Every form, group and partner link in one place. Most people start with the WhatsApp community, which is free."
      >
        <SmartLink
          href={siteContent.links.whatsappCommunity}
          className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-full px-6 text-base")}
        >
          Join the WhatsApp community
        </SmartLink>
        <Link href="/guide" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 rounded-full px-6 text-base")}>
          Help me choose
        </Link>
      </PageIntro>

      <Section innerClassName="pt-6 sm:pt-8">
        <div className="grid gap-10 md:grid-cols-2">
          {categoryOrder.map((category) => {
            const items = initiativeList.filter((item) => item.category === category);
            if (items.length === 0) return null;
            return (
              <section key={category} aria-labelledby={`join-${category}`}>
                <h2 id={`join-${category}`} className="text-xl font-bold">
                  {categoryLabel[category]}
                </h2>
                <ul className="mt-3 grid gap-2">
                  {items.map((item) => (
                    <li key={item.id}>
                      <SmartLink href={item.applyUrl} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:bg-muted">
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-2">
                            <span className="font-semibold">{item.name}</span>
                            <CostBadge item={item} />
                          </span>
                          <span className="mt-0.5 block text-sm text-muted-foreground">{item.applyLabel}</span>
                        </span>
                        <ArrowUpRight className="size-5 shrink-0 text-muted-foreground" aria-hidden />
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
          <section aria-labelledby="join-partners">
            <h2 id="join-partners" className="text-xl font-bold">
              Partners and team
            </h2>
            <ul className="mt-3 grid gap-2">
              {[
                { href: "/brands#contact", label: "Brand partnerships", note: "Send a brief" },
                { href: "/founders", label: "Founders", note: "Pitch deck and launchpad" },
                { href: "/contact", label: "Anything else", note: "Message the team" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:bg-muted">
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">{link.label}</span>
                      <span className="mt-0.5 block text-sm text-muted-foreground">{link.note}</span>
                    </span>
                    <ArrowUpRight className="size-5 shrink-0 text-muted-foreground" aria-hidden />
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
