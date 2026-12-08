"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

/**
 * Rises and fades in the first time it scrolls into view.
 * The server HTML is always visible (no-JS visitors and crawlers see everything); only content that is
 * still below the fold after hydration is hidden and then revealed.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li";
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const reduced = useReducedMotion();
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    // Only hide what the visitor cannot see yet.
    if (node.getBoundingClientRect().top > window.innerHeight) {
      const id = requestAnimationFrame(() => setArmed(true));
      return () => cancelAnimationFrame(id);
    }
  }, []);

  const hidden = armed && !inView;
  const Component = as === "li" ? motion.li : motion.div;
  return (
    <Component
      ref={ref as never}
      className={className}
      initial={false}
      animate={hidden ? { opacity: 0, y: reduced ? 0 : 32, scale: reduced ? 1 : 0.97 } : { opacity: 1, y: 0, scale: 1 }}
      transition={hidden ? { duration: 0 } : { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}
