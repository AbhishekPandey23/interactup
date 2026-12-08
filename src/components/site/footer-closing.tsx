"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Shows the footer's closing line everywhere except the home page, which ends on its own join section. */
export function FooterClosing({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/") return null;
  return <>{children}</>;
}
