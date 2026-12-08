"use client";

import { useRef, type ReactNode } from "react";
import { belowFold, gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * Four columns on desktop, two on phones; tiles come in three sizes (1x1, 2x1, 2x2).
 * Tiles below the fold rise in with a stagger as the grid scrolls into view (GSAP ScrollTrigger).
 */
export function BentoGrid({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const items = belowFold(gsap.utils.toArray<HTMLElement>("[data-bento-item]", ref.current));
      if (items.length === 0) return;
      const reduced = prefersReducedMotion();
      gsap.set(items, { autoAlpha: 0, y: reduced ? 0 : 48, scale: reduced ? 1 : 0.96 });
      ScrollTrigger.batch(items, {
        start: "top 92%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: reduced ? 0.3 : 0.9,
            ease: "iu.pop",
            stagger: 0.08,
            clearProps: "transform",
          }),
      });
    },
    { scope: ref }
  );

  return (
    <ul ref={ref} className={cn("grid grid-flow-dense grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:auto-rows-[14rem]", className)}>
      {children}
    </ul>
  );
}
