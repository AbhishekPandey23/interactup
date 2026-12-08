"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";
import type { Stat } from "@/content/types";

function Counter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  // Start at the real number so the static page, crawlers and no-JS visitors never see "0+".
  const [value, setValue] = useState(stat.value);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const controls = animate(0, stat.value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, stat.value]);

  return (
    <div className="rounded-2xl border border-background/10 bg-background/5 p-5">
      <span ref={ref} className="font-heading text-4xl font-bold text-primary sm:text-5xl">
        {value.toLocaleString("en-IN")}
        {stat.suffix}
      </span>
      <p className="mt-2 text-sm text-background/75">{stat.label}</p>
    </div>
  );
}

export function ImpactCounters({ stats }: { stats: Stat[] }) {
  return (
    <section className="bg-foreground text-background">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-bold sm:text-4xl">A national movement, built by students</h2>
        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map((s) => (
            <Counter key={s.label} stat={s} />
          ))}
        </div>
      </div>
    </section>
  );
}
