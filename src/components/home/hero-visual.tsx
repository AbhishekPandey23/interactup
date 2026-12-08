"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";
import type { SceneLayout } from "./hero-scene";

// three.js only loads in the browser, after the page is interactive, so it never delays the headline.
const HeroScene = dynamic(() => import("./hero-scene"), { ssr: false });

function canUse3D() {
  try {
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    if (nav.connection?.saveData) return false;
    if (nav.deviceMemory !== undefined && nav.deviceMemory < 2) return false;
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    // Any failure here means no 3D; the static bubbles stay.
    return false;
  }
}

const POSTER = {
  cluster: [
    { className: "left-[8%] top-[18%] w-[46%] bg-[var(--path-student)] -rotate-3", tail: "left-[14%]" },
    { className: "right-[6%] top-[8%] w-[34%] bg-[var(--path-college)] rotate-6", tail: "right-[14%]" },
    { className: "right-[10%] bottom-[18%] w-[32%] bg-[var(--path-brand)] -rotate-2", tail: "right-[14%]" },
    { className: "left-[12%] bottom-[8%] w-[28%] bg-[var(--path-founder)] rotate-3", tail: "left-[14%]" },
  ],
  sides: [
    { className: "left-[5%] top-[16%] w-[11%] bg-[var(--path-student)] -rotate-6", tail: "left-[14%]" },
    { className: "left-[4%] top-[46%] w-[8%] bg-[var(--path-founder)] rotate-3", tail: "left-[14%]" },
    { className: "right-[6%] top-[14%] w-[9%] bg-[var(--path-college)] rotate-6", tail: "right-[14%]" },
    { className: "right-[10%] top-[56%] w-[8%] bg-[var(--path-brand)] -rotate-3", tail: "right-[14%]" },
  ],
};

/** The static composition: shown first, kept for no-WebGL, Save-Data and low-memory devices. */
function BubblePoster({ hidden, layout }: { hidden: boolean; layout: SceneLayout }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 transition-opacity duration-700", hidden && "opacity-0")}>
      {POSTER[layout].map((b) => (
        <div key={b.className} className={cn("absolute grid aspect-[1.45] place-items-center rounded-[28%] shadow-xl", b.className)}>
          <span className={cn("absolute -bottom-[10%] size-[22%] rotate-45 rounded-sm bg-inherit", b.tail)} />
          <span className="relative flex gap-[12%]">
            {[0, 1, 2].map((i) => (
              <span key={i} className="size-2 rounded-full bg-background sm:size-2.5" />
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}

/**
 * The 3D path bubbles. "sides": full-width behind a centred headline (large screens).
 * "cluster": a square stage of its own (phones). `media` decides which screens load the 3D scene at all.
 */
export function HeroVisual({
  hint,
  layout = "cluster",
  media,
  className,
}: {
  hint?: string;
  layout?: SceneLayout;
  media?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion() ?? false;
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);
  const [small, setSmall] = useState(false);

  // Scroll story: as the visitor scrolls the first ~700px, the bubbles drift apart and fade a little.
  const { scrollY } = useScroll();
  const progress = useTransform(scrollY, [0, 700], [0, 1], { clamp: true });
  const opacity = useTransform(scrollY, [200, 700], [1, 0.4]);

  useEffect(() => {
    if (!canUse3D() || (media && !window.matchMedia(media).matches)) return;
    const start = () => {
      setSmall(window.matchMedia("(max-width: 640px)").matches);
      setEnabled(true);
    };
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(start, 400);
    return () => clearTimeout(id);
  }, [media]);

  // Stop rendering while the hero is off screen.
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "100px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div ref={ref} style={{ opacity }} className={cn("relative", className)}>
      <BubblePoster hidden={ready} layout={layout} />
      {enabled && (
        <div className={cn("absolute inset-0 transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")}>
          <HeroScene progress={progress} active={visible} reducedMotion={reduced} small={small} layout={layout} onReady={() => setReady(true)} />
        </div>
      )}
      {hint && (
        <p
          aria-hidden
          className={cn(
            "label-mono pointer-events-none absolute inset-x-0 bottom-3 text-center text-muted-foreground transition-opacity duration-700",
            ready ? "opacity-100" : "opacity-0"
          )}
        >
          {hint}
        </p>
      )}
    </motion.div>
  );
}
