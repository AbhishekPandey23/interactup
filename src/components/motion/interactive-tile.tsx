"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { gsap, hasFinePointer, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * A glass card that answers the cursor: a soft light follows the pointer and the card tilts a few degrees towards it.
 * Mouse and trackpad only; on touch screens and with reduced motion it stays still.
 */
export function InteractiveTile({
  href,
  label,
  className,
  glare = "light",
  children,
}: {
  href?: string;
  label?: string;
  className?: string;
  glare?: "light" | "dark";
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || !hasFinePointer() || prefersReducedMotion()) return;
      gsap.set(el, { transformPerspective: 900 });
      const rotateX = gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "iu.out" });
      const rotateY = gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "iu.out" });

      function move(event: PointerEvent) {
        const box = el!.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width;
        const y = (event.clientY - box.top) / box.height;
        el!.style.setProperty("--mx", `${x * 100}%`);
        el!.style.setProperty("--my", `${y * 100}%`);
        rotateY((x - 0.5) * 6);
        rotateX((0.5 - y) * 6);
      }
      function leave() {
        rotateX(0);
        rotateY(0);
      }
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    },
    { scope: ref }
  );

  const classes = cn("group/tile relative isolate flex h-full flex-col overflow-hidden rounded-3xl will-change-transform", className);
  const glow = (
    <span
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover/tile:opacity-100",
        glare === "light"
          ? "bg-[radial-gradient(28rem_circle_at_var(--mx,50%)_var(--my,50%),color-mix(in_oklch,var(--background)_85%,transparent),transparent_45%)]"
          : "bg-[radial-gradient(28rem_circle_at_var(--mx,50%)_var(--my,50%),color-mix(in_oklch,var(--background)_14%,transparent),transparent_45%)]"
      )}
    />
  );

  if (href) {
    return (
      <Link ref={ref as React.Ref<HTMLAnchorElement>} href={href} aria-label={label} className={classes}>
        {glow}
        {children}
      </Link>
    );
  }
  return (
    <div ref={ref as React.Ref<HTMLDivElement>} className={classes}>
      {glow}
      {children}
    </div>
  );
}
