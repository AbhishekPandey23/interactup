"use server";

import { createClient } from "@supabase/supabase-js";

export type InquiryKind = "college" | "brand" | "volunteer" | "contact";

export type SaveInquiryResult = { ok: true } | { ok: false; reason: "not-configured" | "invalid" | "failed" };

const KINDS: InquiryKind[] = ["college", "brand", "volunteer", "contact"];

// Form field names that map onto the table's own columns; everything else goes into `details`.
const COLUMN_FOR_FIELD: Record<string, "name" | "email" | "phone" | "organisation" | "message"> = {
  name: "name",
  coordinator: "name",
  email: "email",
  phone: "phone",
  institution: "organisation",
  company: "organisation",
  college: "organisation",
  message: "message",
  goal: "message",
  notes: "message",
  help: "message",
};

const MAX_FIELDS = 12;
const MAX_VALUE = 2000;

/**
 * Saves a form inquiry to Supabase so the team has a record even if the visitor never presses send in WhatsApp.
 * Called from the browser, so it treats every input as untrusted. The key can only insert (see supabase/migrations).
 */
export async function saveInquiry(input: {
  kind: string;
  fields: Record<string, string>;
  page: string;
  /** Honeypot: real visitors leave this empty */
  website?: string;
}): Promise<SaveInquiryResult> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return { ok: false, reason: "not-configured" };

  // Bots fill every field; pretend it worked and store nothing.
  if (input.website) return { ok: true };

  if (!KINDS.includes(input.kind as InquiryKind)) return { ok: false, reason: "invalid" };
  const entries = Object.entries(input.fields ?? {});
  if (entries.length === 0 || entries.length > MAX_FIELDS) return { ok: false, reason: "invalid" };

  const row: {
    kind: InquiryKind;
    page: string;
    name?: string;
    email?: string;
    phone?: string;
    organisation?: string;
    message?: string;
    details: Record<string, string>;
  } = { kind: input.kind as InquiryKind, page: String(input.page ?? "").slice(0, 200), details: {} };

  for (const [field, raw] of entries) {
    if (typeof raw !== "string") return { ok: false, reason: "invalid" };
    const value = raw.trim().slice(0, MAX_VALUE);
    if (!value) continue;
    const column = COLUMN_FOR_FIELD[field];
    if (column && !row[column]) row[column] = value;
    else row.details[field.slice(0, 40)] = value;
  }
  if (row.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.email)) return { ok: false, reason: "invalid" };

  const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  const { error } = await supabase.from("inquiries").insert(row);
  if (error) {
    console.error("saveInquiry failed", error.code, error.message);
    return { ok: false, reason: "failed" };
  }
  return { ok: true };
}
