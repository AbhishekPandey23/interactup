import Link from "next/link";
import { Suspense } from "react";
import { DesktopNav, DesktopNavFallback } from "./desktop-nav";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";

/** Two dark tabs hanging from a thin bar: the logo on the left, navigation on the right. */
export function SiteHeader() {
  return (
    <header className="pointer-events-none sticky top-0 z-40" style={{ viewTransitionName: "site-header" }}>
      <a
        href="#main"
        className="pointer-events-auto sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-card focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <div className="h-1.5 bg-foreground" />
      <div className="mx-auto flex max-w-[90rem] items-start justify-between gap-4 px-6 sm:px-8">
        <div className="tab-scoop pointer-events-auto rounded-b-2xl bg-foreground py-1.5 pr-4 pl-2 text-background">
          <Logo inverted />
        </div>
        <div className="tab-scoop pointer-events-auto flex items-center gap-1 rounded-b-2xl bg-foreground py-1.5 pr-1.5 pl-2 text-background">
          <Suspense fallback={<DesktopNavFallback />}>
            <DesktopNav />
          </Suspense>
          <Link
            href="/join"
            className="ml-1 hidden h-9 items-center rounded-full bg-violet px-4 text-sm font-semibold text-violet-foreground transition-colors hover:bg-violet/85 sm:inline-flex"
          >
            Join free
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
