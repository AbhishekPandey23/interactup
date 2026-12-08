import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Always pass `htmlFor` (or wrap the control) so the label is tied to its field. */
export function Label({ className, ...props }: ComponentProps<"label">) {
  return <label className={cn("flex items-center gap-2 text-sm leading-none font-medium select-none", className)} {...props} />;
}
