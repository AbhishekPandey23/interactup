"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

// Small hand-made accents that drift around sections: paper planes (a message sent, the "interact" in InteractUp)
// and four-point sparkles. Purely decorative.

export function PaperPlane({ tone = "primary", className, flip = false }: { tone?: "primary" | "violet"; className?: string; flip?: boolean }) {
  const fill = tone === "primary" ? "fill-primary" : "fill-violet";
  return (
    <svg viewBox="0 0 120 80" aria-hidden className={cn("h-auto w-20 overflow-visible", flip && "-scale-x-100", className)}>
      {/* trail */}
      <path d="M2 40 H26" className={cn(tone === "primary" ? "stroke-primary/40" : "stroke-violet/40")} strokeWidth={2} strokeLinecap="round" strokeDasharray="6 6" />
      {/* shadow wing */}
      <path d="M52 52 L96 44 L70 74 Z" className="fill-foreground/15" />
      {/* main body */}
      <path d="M34 20 L112 36 L44 50 L56 36 Z" className={fill} />
      <path d="M44 50 L112 36 L62 62 Z" className={cn(fill, "opacity-70")} />
    </svg>
  );
}

export function Sparkle({ tone = "violet", className }: { tone?: "primary" | "violet"; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={cn("size-12 overflow-visible", className)}>
      <path
        d="M24 3 C26 16 32 22 45 24 C32 26 26 32 24 45 C22 32 16 26 3 24 C16 22 22 16 24 3 Z"
        className={cn(tone === "primary" ? "fill-primary" : "fill-violet", "stroke-card")}
        strokeWidth={3}
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * A layer of doodles placed absolutely inside a section. Each one bobs on its own loop and drifts with scroll.
 * Pass positions as Tailwind classes; hidden from assistive tech and never takes clicks.
 */
export function Doodles({
  items,
  className,
}: {
  items: { kind: "plane" | "sparkle"; tone?: "primary" | "violet"; className: string; flip?: boolean }[];
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const nodes = gsap.utils.toArray<HTMLElement>("[data-doodle]", ref.current);
      nodes.forEach((node, i) => {
        const plane = node.dataset.doodle === "plane";
        gsap.to(node, {
          y: plane ? -14 : -8,
          x: plane ? (i % 2 ? -10 : 10) : 0,
          rotation: plane ? (i % 2 ? -6 : 6) : 25,
          duration: plane ? 2.6 + (i % 3) * 0.4 : 3.4,
          ease: "iu.inOut",
          yoyo: true,
          repeat: -1,
        });
        gsap.to(node, {
          yPercent: plane ? -120 : -60,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 1 },
        });
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {items.map((item, i) => (
        <div key={i} data-doodle={item.kind} className={cn("absolute", item.className)}>
          {item.kind === "plane" ? <PaperPlane tone={item.tone} flip={item.flip} /> : <Sparkle tone={item.tone} />}
        </div>
      ))}
    </div>
  );
}
