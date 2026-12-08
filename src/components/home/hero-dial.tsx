"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { DialFace, DialNeedle } from "./dial";

const CX = 600;
const CY = 1150;
const R = 1000;
const STEP = 13;

/**
 * The hero's dial: the five journey steps sit on its rim, "Join" under the needle.
 * Scrolling away from the hero turns the dial one notch, so "Speak" arrives: the journey has started.
 */
export function HeroDial({ labels }: { labels: string[] }) {
  const ref = useRef<SVGSVGElement>(null);
  const start = STEP * 2; // rotate so the first label (at -2 steps) sits under the needle

  useGSAP(
    () => {
      const rotor = ref.current?.querySelector("[data-dial-rotor]");
      if (!rotor) return;
      if (prefersReducedMotion()) return;
      gsap.fromTo(rotor, { rotation: start, svgOrigin: `${CX} ${CY}` }, {
        rotation: start - STEP,
        svgOrigin: `${CX} ${CY}`,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top 80%", end: "bottom top", scrub: 0.8 },
      });
    },
    { scope: ref }
  );

  return (
    <svg ref={ref} viewBox="0 0 1200 440" aria-hidden className="block h-auto w-full overflow-visible" preserveAspectRatio="xMidYMin slice">
      <DialFace labels={labels} cx={CX} cy={CY} r={R} startAngle={-STEP * 2} step={STEP} span={30} rotation={start} />
      <DialNeedle x1={CX} y1={110} x2={CX} y2={440} dot={[CX, CY - R]} />
    </svg>
  );
}
