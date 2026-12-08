"use client";

import { useRef, useState } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const C = 200;
const R = 150;

/**
 * The four-step learning cycle as a ring: numbered tags at 12, 3, 6 and 9 o'clock and a needle that sweeps
 * round as the visitor scrolls through the section, lighting each step in turn. The steps are also a list,
 * so nothing depends on the animation.
 */
export function CycleRing({ steps }: { steps: { title: string; body: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const n = steps.length;

  useGSAP(
    () => {
      const needle = ref.current?.querySelector("[data-needle]");
      if (!needle) return;
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        needle,
        { rotation: 0, svgOrigin: `${C} ${C}` },
        {
          rotation: 360 * ((n - 1) / n),
          svgOrigin: `${C} ${C}`,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 70%",
            end: "bottom 45%",
            scrub: 0.6,
            onUpdate: (self) => setActive(Math.min(n - 1, Math.round(self.progress * (n - 1)))),
          },
        }
      );
    },
    { scope: ref }
  );

  const at = (i: number, radius: number) => {
    const a = ((i / n) * 360 - 90) * (Math.PI / 180);
    return [C + Math.cos(a) * radius, C + Math.sin(a) * radius];
  };

  return (
    <div ref={ref} className="grid items-center gap-10 lg:grid-cols-[minmax(0,26rem)_1fr]">
      <div className="relative mx-auto w-full max-w-sm">
        <svg viewBox="0 0 400 400" aria-hidden className="h-auto w-full overflow-visible">
          <circle cx={C} cy={C} r={R} fill="none" className="stroke-foreground/25" strokeWidth={2} />
          <circle cx={C} cy={C} r={R - 40} fill="none" className="stroke-foreground/20" strokeWidth={1} strokeDasharray="3 6" />
          {Array.from({ length: 72 }, (_, i) => {
            const [x1, y1] = at(i / (72 / n), R);
            const [x2, y2] = at(i / (72 / n), R - (i % 18 === 0 ? 22 : 9));
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className={i % 18 === 0 ? "stroke-foreground/60" : "stroke-foreground/25"} strokeWidth={i % 18 === 0 ? 3 : 1.5} strokeLinecap="round" />;
          })}
          <g data-needle>
            <line x1={C} y1={C - R + 34} x2={C} y2={C - R} className="stroke-foreground" strokeWidth={2.5} />
            <circle cx={C} cy={C - R} r={8} className="fill-background stroke-primary" strokeWidth={4} />
          </g>
          {steps.map((_, i) => {
            const [x, y] = at(i, R + 34);
            return (
              <g key={i} transform={`translate(${x} ${y})`}>
                <rect x={-24} y={-17} width={48} height={34} rx={8} className={cn("transition-colors duration-300", i <= active ? "fill-primary" : "fill-card stroke-border")} strokeWidth={2} />
                <text textAnchor="middle" dominantBaseline="central" className={cn("font-mono text-[1.1rem] font-bold", i <= active ? "fill-primary-foreground" : "fill-muted-foreground")}>
                  {String(i + 1).padStart(2, "0")}
                </text>
              </g>
            );
          })}
        </svg>
        <p aria-hidden className="absolute inset-0 grid place-items-center px-24 text-center font-heading text-xl leading-tight font-semibold text-balance">
          {steps[active].title}
        </p>
      </div>
      <ol className="grid gap-3">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className={cn(
              "flex gap-4 rounded-2xl p-4 transition-[background-color,box-shadow] duration-300",
              i === active ? "bg-card shadow-lg ring-1 ring-border" : "bg-transparent"
            )}
          >
            <span className={cn("label-mono mt-1 shrink-0 self-start rounded-md px-2 py-1", i === active ? "bg-primary text-primary-foreground" : "bg-foreground/10")}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span>
              <span className="block text-xl font-semibold tracking-tight">{step.title}</span>
              <span className="mt-1 block text-muted-foreground">{step.body}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
