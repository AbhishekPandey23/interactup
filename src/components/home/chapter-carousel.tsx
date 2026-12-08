"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { HomeContent } from "@/content/types";
import { cn } from "@/lib/utils";

type Item = HomeContent["chapters"]["items"][number];

/**
 * A row of big picture cards that snaps to the centre, like flipping through a portfolio.
 * The centred card is in focus; its name and tags show underneath. Scroll, swipe or use the arrows.
 */
export function ChapterCarousel({ items }: { items: Item[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  // The card nearest the centre of the track is the active one.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-card]"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.card));
        }
      },
      { root: el, rootMargin: "0px -45% 0px -45%", threshold: 0 }
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  // Start on the second card so the row reads as a row on wide screens.
  useEffect(() => {
    const el = track.current;
    const card = el?.querySelector<HTMLElement>('[data-card="1"]');
    if (el && card) el.scrollLeft = card.offsetLeft - (el.clientWidth - card.clientWidth) / 2;
  }, []);

  function go(delta: number) {
    const el = track.current;
    const next = el?.querySelector<HTMLElement>(`[data-card="${Math.min(items.length - 1, Math.max(0, active + delta))}"]`);
    if (!el || !next) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: next.offsetLeft - (el.clientWidth - next.clientWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  }

  const current = items[active];

  return (
    <div>
      <ul
        ref={track}
        aria-label="InteractUp programmes"
        className="scrollbar-none flex snap-x snap-mandatory gap-5 overflow-x-auto px-[12vw] pb-4 [scrollbar-width:none] sm:px-[22vw] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, i) => (
          <li key={item.title} data-card={i} className="w-[76vw] shrink-0 snap-center sm:w-[56vw] lg:w-[44rem]">
            <Link
              href={item.href}
              aria-label={`${item.title}: ${item.tags.join(", ")}`}
              className={cn(
                "group relative block aspect-[16/10] overflow-hidden rounded-[2rem] bg-foreground shadow-xl ring-1 ring-foreground/10 transition-[scale,opacity] duration-500 outline-none focus-visible:ring-4 focus-visible:ring-ring",
                i === active ? "scale-100 opacity-100" : "scale-[0.92] opacity-70"
              )}
            >
              {item.fit === "photo" ? (
                <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 44rem, 76vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              ) : (
                <>
                  <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 44rem, 76vw" className="scale-125 object-cover opacity-40 blur-2xl" />
                  <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 30rem, 60vw" className="object-contain p-5 transition-transform duration-700 group-hover:scale-105" />
                </>
              )}
              <span className="label-mono absolute top-4 left-4 rounded-md bg-background/90 px-2 py-1 text-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mx-auto mt-6 flex max-w-6xl flex-col items-center gap-3 px-4 text-center">
        <p className="text-xl font-medium tracking-tight" aria-live="polite">
          {current.title}
        </p>
        <ul className="flex flex-wrap justify-center gap-2" aria-label="Tags">
          {current.tags.map((tag) => (
            <li key={tag} className="label-mono rounded-full px-3 py-1 ring-1 ring-foreground/25">
              {tag}
            </li>
          ))}
        </ul>
        <div className="mt-3 flex gap-2">
          <Button variant="outline" size="icon-lg" className="size-11 rounded-full" onClick={() => go(-1)} disabled={active === 0} aria-label="Previous">
            <ArrowLeft />
          </Button>
          <Button variant="outline" size="icon-lg" className="size-11 rounded-full" onClick={() => go(1)} disabled={active === items.length - 1} aria-label="Next">
            <ArrowRight />
          </Button>
        </div>
      </div>
    </div>
  );
}
