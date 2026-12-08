import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { siteContent } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { navGroups } from "./nav-links";
import { SmartLink } from "./smart-link";

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-col gap-6 border-b border-background/15 pb-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <p className="font-heading text-2xl font-bold text-balance sm:text-3xl">Start where you are. Find your people.</p>
            <p className="mt-2 text-background/70">Free to join. Most members start in the WhatsApp community.</p>
          </div>
          <SmartLink
            href={siteContent.links.whatsappCommunity}
            className={cn(buttonVariants({ size: "lg" }), "h-12 shrink-0 self-start rounded-full px-6 text-base md:self-auto")}
          >
            Join on WhatsApp
          </SmartLink>
        </div>

        <div className="grid gap-10 pt-10 md:grid-cols-[1.3fr_repeat(3,1fr)]">
          <div>
            <Logo inverted />
            <p className="mt-4 max-w-xs text-sm text-background/70">{siteContent.description}</p>
            <div className="mt-4 space-y-1 text-sm">
              <SmartLink href={siteContent.links.whatsappContact} className="block text-background/70 hover:text-background">
                WhatsApp {siteContent.contact.phoneDisplay}
              </SmartLink>
              {siteContent.contact.instagram && (
                <SmartLink href={siteContent.contact.instagram} className="block text-background/70 hover:text-background">
                  Instagram
                </SmartLink>
              )}
            </div>
          </div>
          {navGroups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <p className="text-sm font-semibold">{group.title}</p>
              <ul className="mt-3 space-y-2 text-sm">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-background/70 transition-colors hover:text-background">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="border-t border-background/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-background/70 sm:flex-row sm:justify-between sm:px-6">
          <p>© 2026 InteractUp Community. A national youth NGO, built for students and builders.</p>
          <Link href="/privacy" className="hover:text-background">
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}
