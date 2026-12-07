import Link from "next/link";
import { siteContent } from "@/lib/content";
import { navLinks } from "./nav-links";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-foreground text-background">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-heading text-2xl font-bold">
            Interact<span className="text-primary">Up</span>
          </p>
          <p className="mt-3 max-w-xs text-sm text-background/70">{siteContent.description}</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-2 text-sm">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-background/80 hover:text-background">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="text-sm">
          <p className="font-medium">Partnership questions?</p>
          <a
            href={siteContent.links.whatsappContact}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-primary hover:underline"
          >
            Chat with the team on WhatsApp
          </a>
        </div>
      </div>
      <p className="border-t border-background/10 py-5 text-center text-xs text-background/60">
        InteractUp, a registered national youth NGO. Website reimagined for InteractUp Nexus 2026.
      </p>
    </footer>
  );
}
