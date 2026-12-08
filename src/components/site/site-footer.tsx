import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { siteContent } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { navGroups } from "./nav-links";
import { SmartLink } from "./smart-link";

/** A big closing line on the page's own background, then a dark panel with the site map. */
export function SiteFooter() {
  const { footer } = siteContent;
  return (
    <footer>
      <div className="mx-auto max-w-6xl px-4 pt-20 pb-16 text-center sm:px-6 sm:pt-28">
        <p className="label-mono text-muted-foreground">{footer.caption}</p>
        <p className="mx-auto mt-5 max-w-4xl font-heading text-5xl leading-[0.95] font-semibold tracking-[-0.045em] text-balance sm:text-7xl">
          {footer.closing[0]} <span className="text-primary">{footer.closing[1]}</span>
        </p>
        <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">{footer.sub}</p>
        <SmartLink
          href={siteContent.links.whatsappCommunity}
          className={cn(buttonVariants({ size: "lg" }), "mt-8 h-12 rounded-full px-7 text-base")}
        >
          Join on WhatsApp
        </SmartLink>
      </div>

      <div className="mx-2 rounded-t-[2.5rem] bg-foreground text-background sm:mx-4">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 pt-12 pb-10 md:grid-cols-[1.3fr_repeat(3,1fr)]">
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
              <p className="label-mono text-background/70">{group.title}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-background/80 transition-colors hover:text-background">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="border-t border-background/15">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-5 text-xs text-background/70 sm:flex-row sm:justify-between">
            <p>© 2026 InteractUp Community. A national youth NGO, built for students and builders.</p>
            <Link href="/privacy" className="hover:text-background">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
