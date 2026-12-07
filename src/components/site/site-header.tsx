import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { siteContent } from "@/lib/content";
import { cn } from "@/lib/utils";
import { MobileNav } from "./mobile-nav";
import { navLinks } from "./nav-links";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="font-heading text-xl font-bold tracking-tight">
          Interact<span className="text-primary">Up</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={siteContent.links.whatsappCommunity}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ size: "lg" }), "hidden rounded-full px-4 sm:inline-flex")}
          >
            Join free
          </a>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
