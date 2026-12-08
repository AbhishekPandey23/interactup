import { ArrowRight } from "lucide-react";
import { SmartLink } from "@/components/site/smart-link";
import type { Announcement } from "@/content/types";

export function AnnouncementList({ items }: { items: Announcement[] }) {
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {items.map((item) => (
        <li key={item.id} className="flex flex-col rounded-2xl bg-card p-5 ring-1 ring-border">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{item.label}</span> · {item.dateLabel}
          </p>
          <h3 className="mt-2 text-lg font-semibold text-balance">{item.title}</h3>
          <p className="mt-1 flex-1 text-sm text-muted-foreground">{item.body}</p>
          {item.cta && (
            <SmartLink
              href={item.cta.href}
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              {item.cta.label} <ArrowRight className="size-4" aria-hidden />
            </SmartLink>
          )}
        </li>
      ))}
    </ul>
  );
}
