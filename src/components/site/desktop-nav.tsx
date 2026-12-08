"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { isActive, primaryNav } from "./nav-links";

const linkClass =
  "rounded-full px-3 py-2 text-sm font-medium text-background/75 transition-colors hover:bg-background/10 hover:text-background";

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
            className={cn(linkClass, active && "bg-background/15 text-background")}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
