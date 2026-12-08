"use client";

import { createContext, useContext, useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/utils";

// Built on native radio inputs, so arrow keys, focus and screen readers work the way browsers already do.

type Ctx = { name: string; value: string; onValueChange?: (value: string) => void };
const RadioContext = createContext<Ctx | null>(null);

export function RadioGroup({
  value,
  onValueChange,
  className,
  children,
  ...props
}: Omit<ComponentProps<"div">, "onChange"> & {
  value: string;
  onValueChange?: (value: string) => void;
  children: ReactNode;
}) {
  const name = useId();
  return (
    <RadioContext.Provider value={{ name, value, onValueChange }}>
      <div role="radiogroup" className={cn("grid w-full gap-2", className)} {...props}>
        {children}
      </div>
    </RadioContext.Provider>
  );
}

export function RadioGroupItem({ value, className, ...props }: Omit<ComponentProps<"input">, "type" | "checked" | "name">) {
  const ctx = useContext(RadioContext);
  if (!ctx) throw new Error("RadioGroupItem must be inside RadioGroup");
  return (
    <input
      type="radio"
      name={ctx.name}
      value={value}
      checked={ctx.value === value}
      onChange={() => ctx.onValueChange?.(String(value))}
      className={cn(
        "grid size-4 shrink-0 cursor-pointer appearance-none place-content-center rounded-full border border-input bg-card transition-[border-color,box-shadow] outline-none",
        "before:size-2 before:scale-0 before:rounded-full before:bg-primary-foreground before:transition-transform checked:border-primary checked:bg-primary checked:before:scale-100",
        "focus-visible:ring-3 focus-visible:ring-ring/50",
        className
      )}
      {...props}
    />
  );
}
