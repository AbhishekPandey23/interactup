"use client";

import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

// Register once, in the browser only. Import gsap helpers from here so the plugins and eases always exist.
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, useGSAP);

  // InteractUp's motion curves. Use these names everywhere instead of built-in eases, so all motion feels like one brand.
  // iu.out: a quick start that glides to rest, for things arriving (tiles, words).
  CustomEase.create("iu.out", "M0,0 C0.16,1 0.3,1 1,1");
  // iu.pop: arrives with a small, friendly overshoot, for playful details.
  CustomEase.create("iu.pop", "M0,0 C0.12,0.6 0.2,1.12 0.48,1.06 0.7,1.01 0.8,1 1,1");
  // iu.inOut: even ease in and out, for scrubbed scroll effects.
  CustomEase.create("iu.inOut", "M0,0 C0.65,0 0.35,1 1,1");
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** True for a mouse or trackpad; cursor effects are skipped on touch screens. */
export function hasFinePointer() {
  return typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

/** Elements that are still below the fold; only these get an entrance animation, so nothing visible ever blinks. */
export function belowFold<T extends Element>(elements: T[]) {
  return elements.filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.95);
}

export { CustomEase, gsap, ScrollTrigger, SplitText, useGSAP };
