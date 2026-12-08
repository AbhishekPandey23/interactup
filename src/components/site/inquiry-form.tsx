"use client";

import { useId, useState, useTransition, type FormEvent } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { whatsappMessageLink } from "@/lib/content";
import { saveInquiry, type InquiryKind } from "@/lib/inquiries";
import { cn } from "@/lib/utils";

export type InquiryField = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "number" | "month" | "textarea";
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
  min?: number;
  /** Spans both columns on wider screens */
  wide?: boolean;
};

/**
 * Collects an inquiry, saves a copy to Supabase (server action) and hands it to WhatsApp
 * with the message ready to send, the channel the InteractUp team already answers.
 */
export function InquiryForm({
  kind,
  fields,
  heading,
  submitLabel = "Continue to WhatsApp",
  className,
}: {
  kind: InquiryKind;
  fields: InquiryField[];
  /** First line of the WhatsApp message */
  heading: string;
  submitLabel?: string;
  className?: string;
}) {
  const formId = useId();
  const [sentLink, setSentLink] = useState<string | null>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState<boolean | null>(null);
  const [, startSaving] = useTransition();

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const filled: Record<string, string> = {};
    for (const field of fields) filled[field.name] = String(data.get(field.name) ?? "").trim();
    const lines = fields.filter((field) => filled[field.name]).map((field) => `${field.label}: ${filled[field.name]}`);
    const link = whatsappMessageLink([heading, "", ...lines].join("\n"));

    // Open WhatsApp inside the click so popup blockers allow it, then save the copy in the background.
    window.open(link, "_blank", "noopener,noreferrer");
    setValues(filled);
    setSentLink(link);
    setSaved(null);
    startSaving(async () => {
      const result = await saveInquiry({
        kind,
        fields: filled,
        page: window.location.pathname,
        website: String(data.get("website") ?? ""),
      }).catch(() => null);
      setSaved(result?.ok ?? false);
    });
  }

  if (sentLink) {
    return (
      <div role="status" className={cn("rounded-3xl border border-border bg-card p-6 sm:p-8", className)}>
        <CheckCircle2 className="size-8 text-success" aria-hidden />
        <p className="mt-3 text-xl font-semibold">Your message is ready in WhatsApp</p>
        <p className="mt-1 text-muted-foreground">
          Press send in WhatsApp and the team will reply there. If it did not open, use the button below.
        </p>
        {saved && <p className="mt-2 text-sm text-muted-foreground">We have also saved your details for the team.</p>}
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={sentLink}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ size: "lg" }), "h-11 rounded-full px-5")}
          >
            <MessageCircle data-icon="inline-start" /> Open WhatsApp
          </a>
          <Button variant="outline" size="lg" className="h-11 rounded-full px-5" onClick={() => setSentLink(null)}>
            Edit details
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={cn("rounded-3xl border border-border bg-card p-6 sm:p-8", className)}>
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => {
          const id = `${formId}-${field.name}`;
          const shared = {
            id,
            name: field.name,
            required: field.required,
            placeholder: field.placeholder,
            autoComplete: field.autoComplete,
            defaultValue: values[field.name],
          };
          return (
            <div key={field.name} className={cn("grid gap-1.5", (field.wide || field.type === "textarea") && "sm:col-span-2")}>
              <Label htmlFor={id}>
                {field.label}
                {!field.required && <span className="font-normal text-muted-foreground"> (optional)</span>}
              </Label>
              {field.type === "textarea" ? (
                <Textarea {...shared} rows={4} />
              ) : (
                <Input {...shared} type={field.type ?? "text"} min={field.min} className="h-11" />
              )}
            </div>
          );
        })}
      </div>
      {/* Honeypot for bots: hidden from people and screen readers */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <Button type="submit" size="lg" className="mt-6 h-12 w-full rounded-full px-6 text-base sm:w-auto">
        <MessageCircle data-icon="inline-start" /> {submitLabel}
      </Button>
      <p className="mt-3 text-xs text-muted-foreground">
        Your details go to the InteractUp team and WhatsApp opens with them filled in.{" "}
        <a href="/privacy" className="underline underline-offset-2 hover:text-foreground">
          Privacy
        </a>
      </p>
    </form>
  );
}
