"use client";

import { createContext, useContext, useEffect, useId, useRef, type ComponentProps, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./button";

// A modal built on the native <dialog> element: the browser traps focus, closes on Escape,
// returns focus to the opener and makes the page behind inert.

type Ctx = { open: boolean; onOpenChange: (open: boolean) => void; titleId: string; descriptionId: string };
const DialogContext = createContext<Ctx | null>(null);

function useDialog() {
  const ctx = useContext(DialogContext);
  if (!ctx) throw new Error("Dialog parts must be inside <Dialog>");
  return ctx;
}

export function Dialog({ open, onOpenChange, children }: { open: boolean; onOpenChange: (open: boolean) => void; children: ReactNode }) {
  const titleId = useId();
  const descriptionId = useId();
  return <DialogContext.Provider value={{ open, onOpenChange, titleId, descriptionId }}>{children}</DialogContext.Provider>;
}

export function DialogContent({ className, children, showCloseButton = true }: { className?: string; children: ReactNode; showCloseButton?: boolean }) {
  const { open, onOpenChange, titleId, descriptionId } = useDialog();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClose={() => onOpenChange(false)}
      // A click on the backdrop lands on the <dialog> itself, outside its inner panel.
      onClick={(event) => {
        if (event.target === event.currentTarget) onOpenChange(false);
      }}
      className={cn(
        "m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-sm overflow-visible rounded-2xl bg-transparent p-0 text-foreground backdrop:bg-foreground/40 backdrop:backdrop-blur-sm",
        "open:animate-[dialog-in_200ms_cubic-bezier(0.16,1,0.3,1)]",
        className
      )}
    >
      {open && (
        <div className="relative grid gap-4 rounded-2xl bg-card p-4 shadow-2xl ring-1 ring-foreground/10">
          {children}
          {showCloseButton && (
            <Button variant="ghost" size="icon-sm" onClick={() => onOpenChange(false)} aria-label="Close" className="absolute top-2 right-2 bg-card/80">
              <X />
            </Button>
          )}
        </div>
      )}
    </dialog>
  );
}

export function DialogTitle({ className, ...props }: ComponentProps<"h2">) {
  const { titleId } = useDialog();
  return <h2 id={titleId} className={cn("font-heading text-base leading-tight font-medium", className)} {...props} />;
}

export function DialogDescription({ className, ...props }: ComponentProps<"p">) {
  const { descriptionId } = useDialog();
  return <p id={descriptionId} className={cn("text-sm text-muted-foreground", className)} {...props} />;
}
