"use client";

import { useRef } from "react";
import { belowFold, gsap, prefersReducedMotion, SplitText, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Tag = "h2" | "h3" | "p";

/**
 * Text that reveals as it scrolls into view, split with GSAP SplitText and triggered by ScrollTrigger.
 * - "words": each word rises out of a line mask (headings)
 * - "lines": each line fades up in turn (lead paragraphs)
 * The server HTML is plain text; SplitText adds an aria-label so screen readers still read whole sentences,
 * and it re-splits on resize and after fonts load (autoSplit).
 */
export function SplitReveal({
  text,
  className,
  as: Component = "h2",
  by = "words",
  delay = 0,
}: {
  text: string;
  className?: string;
  as?: Tag;
  by?: "words" | "lines";
  delay?: number;
}) {
  const ref = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || belowFold([el]).length === 0 || prefersReducedMotion()) return;
      const split = SplitText.create(el, {
        type: by === "words" ? "words,lines" : "lines",
        mask: "lines",
        autoSplit: true,
        onSplit(self) {
          const targets = by === "words" ? self.words : self.lines;
          return gsap.from(targets, {
            yPercent: by === "words" ? 115 : 100,
            opacity: by === "lines" ? 0 : 1,
            duration: by === "words" ? 1 : 0.9,
            ease: "iu.out",
            stagger: by === "words" ? 0.055 : 0.09,
            delay,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        },
      });
      return () => split.revert();
    },
    { scope: ref }
  );

  return (
    <Component ref={ref} className={cn(className)}>
      {text}
    </Component>
  );
}

/** Kept for existing imports: a heading whose words rise in. */
export function SplitHeading({ text, className, as = "h2" }: { text: string; className?: string; as?: "h2" | "h3" }) {
  return <SplitReveal text={text} className={className} as={as} by="words" />;
}
