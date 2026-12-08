"use client";

import { useRef } from "react";
import { belowFold, gsap, prefersReducedMotion, SplitText, useGSAP } from "@/lib/gsap";

/**
 * One big sentence that lights up word by word as the visitor scrolls through it
 * (SplitText words + a scrubbed ScrollTrigger). Key words turn coral when they light up.
 * Without JavaScript, or with reduced motion, it is simply the full sentence.
 */
export function ScrollStatement({ text, highlight, label = "Why InteractUp" }: { text: string; highlight: string[]; label?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || belowFold([el]).length === 0 || prefersReducedMotion()) return;
      const keys = new Set(highlight.map((w) => w.toLowerCase()));
      const split = SplitText.create(el, {
        type: "words",
        autoSplit: true,
        onSplit(self) {
          for (const word of self.words) {
            if (keys.has((word.textContent ?? "").toLowerCase().replace(/[^\p{L}\p{N}]/gu, ""))) word.classList.add("text-primary");
          }
          return gsap.fromTo(
            self.words,
            { opacity: 0.14 },
            {
              opacity: 1,
              stagger: 0.12,
              ease: "iu.inOut",
              scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 40%", scrub: 0.6 },
            }
          );
        },
      });
      return () => split.revert();
    },
    { scope: ref }
  );

  return (
    <section aria-label={label} className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <p ref={ref} className="max-w-4xl font-heading text-3xl leading-[1.15] font-bold text-balance sm:text-5xl">
        {text}
      </p>
    </section>
  );
}
