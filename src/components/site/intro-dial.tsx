"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

const CX = 400;
const CY = 400;
const R = 340;

/**
 * A quarter of the home page dial for the top of every inner page: ticks, a needle and a coral tag with
 * the page's number. It turns a few degrees as the visitor scrolls. Decorative.
 */
export function IntroDial({ number }: { number: string }) {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const rotor = ref.current?.querySelector("[data-rotor]");
      if (!rotor || prefersReducedMotion()) return;
      gsap.to(rotor, {
        rotation: -18,
        svgOrigin: `${CX} ${CY}`,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: 0.6 },
      });
    },
    { scope: ref }
  );

  const ticks = Array.from({ length: 49 }, (_, i) => 180 + i * 1.875); // the left-top quarter, 180° to 270°
  const point = (angle: number, radius: number) => {
    const rad = (angle * Math.PI) / 180;
    return [CX + Math.cos(rad) * radius, CY + Math.sin(rad) * radius];
  };
  const [tx, ty] = point(225, R + 62);

  return (
    <svg ref={ref} viewBox="0 0 420 420" aria-hidden className="h-auto w-full overflow-visible">
      <g data-rotor>
        <circle cx={CX} cy={CY} r={R} fill="none" className="stroke-foreground/25" strokeWidth={2} />
        <circle cx={CX} cy={CY} r={R - 52} fill="none" className="stroke-foreground/20" strokeWidth={1} strokeDasharray="3 6" />
        {ticks.map((a, i) => {
          const major = i % 8 === 0;
          const [x1, y1] = point(a, R);
          const [x2, y2] = point(a, R - (major ? 26 : 12));
          return (
            <line
              key={a}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              className={major ? "stroke-foreground/60" : "stroke-foreground/25"}
              strokeWidth={major ? 3 : 1.5}
              strokeLinecap="round"
            />
          );
        })}
        <g transform={`translate(${tx} ${ty}) rotate(-45)`}>
          <rect x={-40} y={-28} width={80} height={56} rx={12} className="fill-primary" />
          <text textAnchor="middle" dominantBaseline="central" className="fill-primary-foreground font-mono text-[1.75rem] font-bold">
            {number}
          </text>
        </g>
      </g>
      <line x1={CX} y1={CY} x2={point(225, R)[0]} y2={point(225, R)[1]} className="stroke-foreground" strokeWidth={2} />
      <circle cx={point(225, R)[0]} cy={point(225, R)[1]} r={8} className="fill-background stroke-primary" strokeWidth={4} />
    </svg>
  );
}
