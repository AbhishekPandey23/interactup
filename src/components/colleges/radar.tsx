"use client";

import { useRef } from "react";
import { belowFold, gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";

const C = 210;
const R = 140;

/**
 * The seven assessment dimensions as a radar: rings, spokes, labels, and an example student's profile
 * that grows out from the centre when it scrolls into view. `dimensions` are short labels; the full names
 * are listed in the page text.
 */
export function Radar({ dimensions, scores, note }: { dimensions: string[]; scores: number[]; note: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const n = dimensions.length;
  const at = (i: number, r: number) => {
    const a = ((i / n) * 360 - 90) * (Math.PI / 180);
    return [C + Math.cos(a) * r, C + Math.sin(a) * r] as const;
  };
  const shape = scores.map((s, i) => at(i, R * s).join(",")).join(" ");

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion() || belowFold([el]).length === 0) return;
      const profile = el.querySelector("[data-profile]");
      const dots = el.querySelectorAll("[data-dot]");
      gsap.set(profile, { scale: 0, svgOrigin: `${C} ${C}` });
      gsap.set(dots, { scale: 0, transformOrigin: "50% 50%" });
      ScrollTrigger.create({
        trigger: el,
        start: "top 75%",
        once: true,
        onEnter: () => {
          gsap.to(profile, { scale: 1, duration: 1.1, ease: "iu.pop", svgOrigin: `${C} ${C}` });
          gsap.to(dots, { scale: 1, duration: 0.5, ease: "iu.pop", stagger: 0.06, delay: 0.5 });
        },
      });
    },
    { scope: ref }
  );

  return (
    <figure ref={ref} className="mx-auto w-full max-w-md">
      <svg viewBox="0 0 420 420" aria-hidden className="h-auto w-full overflow-visible">
        {[0.25, 0.5, 0.75, 1].map((f) => (
          <polygon
            key={f}
            points={dimensions.map((_, i) => at(i, R * f).join(",")).join(" ")}
            fill="none"
            className={f === 1 ? "stroke-foreground/40" : "stroke-foreground/15"}
            strokeWidth={f === 1 ? 2 : 1}
            strokeDasharray={f === 1 ? undefined : "3 5"}
          />
        ))}
        {dimensions.map((_, i) => {
          const [x, y] = at(i, R);
          return <line key={i} x1={C} y1={C} x2={x} y2={y} className="stroke-foreground/15" strokeWidth={1} />;
        })}
        <polygon data-profile points={shape} className="fill-violet/30 stroke-violet" strokeWidth={3} strokeLinejoin="round" />
        {scores.map((s, i) => {
          const [x, y] = at(i, R * s);
          return <circle key={i} data-dot cx={x} cy={y} r={6} className="fill-primary stroke-background" strokeWidth={3} />;
        })}
        {dimensions.map((d, i) => {
          const [x, y] = at(i, R + 34);
          const anchor = Math.abs(x - C) < 10 ? "middle" : x > C ? "start" : "end";
          return (
            <text key={d} x={x} y={y} textAnchor={anchor} dominantBaseline="central" className="fill-foreground/70 font-mono text-[0.8rem] uppercase">
              {d}
            </text>
          );
        })}
      </svg>
      <figcaption className="label-mono mt-2 text-center text-muted-foreground">{note}</figcaption>
    </figure>
  );
}
