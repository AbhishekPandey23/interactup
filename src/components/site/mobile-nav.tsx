"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { navGroups } from "./nav-links";

/** Phone menu: drops down under the header and holds the full site map. */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <Button
        ref={buttonRef}
        type="button"
        variant="ghost"
        size="icon-lg"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="text-background hover:bg-background/10 hover:text-background"
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </Button>
      {/* Portalled to <body>: the header's backdrop blur would otherwise trap this fixed panel inside the header. */}
      {open &&
        createPortal(
          <div
            id={panelId}
            className="scrollbar-thin fixed lg:hidden inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-border bg-background mask-[linear-gradient(to_bottom,black_calc(100%-2rem),transparent)]"
          >
            <nav aria-label="Site" className="mx-auto grid max-w-6xl gap-8 px-4 py-6 sm:grid-cols-3 sm:px-6">
              {navGroups.map((group) => (
                <div key={group.title}>
                  <p className="px-3 text-sm font-semibold text-muted-foreground">{group.title}</p>
                  <ul className="mt-2">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={() => setOpen(false)}
                          className="block rounded-lg px-3 py-2.5 text-base font-medium hover:bg-muted"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
            <div className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
              <Link
                href="/join"
                onClick={() => setOpen(false)}
                className={cn(buttonVariants({ size: "lg" }), "h-12 w-full rounded-full text-base")}
              >
                Join InteractUp free
              </Link>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
