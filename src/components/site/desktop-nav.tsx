"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { isActive, primaryNav } from "./nav-links";

const linkClass =
  "rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground";

/** Header links without the active state, used while the pathname is unknown during prerendering. */
export function DesktopNavFallback() {
  return (
    <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
      {primaryNav.map((link) => (
        <Link key={link.href} href={link.href} className={linkClass}>
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

export function DesktopNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
      {primaryNav.map((link) => {
        const active = isActive(pathname, link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={cn(linkClass, active && "bg-accent text-accent-foreground hover:bg-accent")}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
