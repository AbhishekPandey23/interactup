export type RoleId = "student" | "college" | "brand" | "founder";

export type Role = {
  id: RoleId;
  label: string;
  tagline: string;
  pitch: string;
  primaryCta: { label: string; href: string };
  highlights: { title: string; body: string; href: string }[];
};

export type InitiativeCategory = "speaking" | "wellness" | "career" | "startup" | "creative" | "community";

export type Initiative = {
  id: string;
  name: string;
  category: InitiativeCategory;
  summary: string;
  format: string;
  cost: "Free" | "Paid";
  audience: string[];
  applyUrl: string;
};

export type EventItem = {
  id: string;
  title: string;
  kind: "Competition" | "Workshop" | "Challenge";
  summary: string;
  applyUrl: string;
  /** ISO date string; leave empty until InteractUp confirms the date */
  date: string;
};

export type Stat = { value: number; suffix: string; label: string };

export type SiteContent = {
  name: string;
  tagline: string;
  description: string;
  stats: Stat[];
  links: {
    whatsappCommunity: string;
    whatsappContact: string;
    partnerForm: string;
    pitchDeckForm: string;
  };
};
