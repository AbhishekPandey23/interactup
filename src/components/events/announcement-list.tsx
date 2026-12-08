import { ArrowUpRight } from "lucide-react";
import { SmartLink } from "@/components/site/smart-link";
import type { Announcement } from "@/content/types";

/** Community news as numbered rows with hairlines, like a notice board. */
export function AnnouncementList({ items }: { items: Announcement[] }) {
  return (
    <ol className="border-t border-foreground/15">
      {items.map((item, i) => (
        <li key={item.id} className="grid gap-3 border-b border-foreground/15 py-6 md:grid-cols-[4rem_10rem_1fr_auto] md:items-baseline md:gap-6">
          <span className="font-mono text-xs font-semibold text-primary">{String(i + 1).padStart(2, "0")}</span>
          <p className="label-mono text-muted-foreground">
            <span className="text-foreground">{item.label}</span> · {item.dateLabel}
          </p>
          <div>
            <h3 className="text-2xl leading-tight font-semibold tracking-tight text-balance">{item.title}</h3>
            <p className="mt-1 text-muted-foreground">{item.body}</p>
          </div>
          {item.cta ? (
            <SmartLink href={item.cta.href} className="inline-flex items-center gap-1 text-sm font-semibold whitespace-nowrap text-primary hover:underline">
              {item.cta.label} <ArrowUpRight className="size-4" aria-hidden />
            </SmartLink>
          ) : (
            <span />
          )}
        </li>
      ))}
    </ol>
  );
}
