import type { ReactNode } from "react";

export function PageIntro({ title, lead, children }: { title: string; lead: string; children?: ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 pb-6 sm:px-6 sm:pt-16">
      <h1 className="max-w-3xl text-4xl font-bold text-balance sm:text-5xl">{title}</h1>
      <p className="mt-3 max-w-2xl text-lg text-pretty text-muted-foreground">{lead}</p>
      {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
    </div>
  );
}
