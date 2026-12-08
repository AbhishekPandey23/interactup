// Types for everything in src/content/*.json.
// Links: a value starting with "/" is a page on this site; anything else opens in a new tab.

export type RoleId = "student" | "college" | "brand" | "founder";

export type Role = {
  id: RoleId;
  label: string;
  tagline: string;
  pitch: string;
  primaryCta: { label: string; href: string };
  highlights: { title: string; body: string; href: string }[];
};

export type InitiativeCategory = "speaking" | "wellness" | "career" | "startup" | "creative" | "impact" | "campus";

export type Initiative = {
  id: string;
  name: string;
  category: InitiativeCategory;
  /** One line for cards */
  summary: string;
  /** A short paragraph for the detail page */
  details: string;
  benefits: string[];
  /** How often or in what shape it runs */
  format: string;
  cost: "Free" | "Paid" | "Invite only";
  /** Optional price or cost note, e.g. "₹2,500, lifetime access" */
  costNote?: string;
  audience: string[];
  applyUrl: string;
  applyLabel: string;
};

export type EventItem = {
  id: string;
  title: string;
  kind: "Competition" | "Workshop" | "Challenge" | "Meetup";
  summary: string;
  applyUrl: string;
  /** ISO date-time, e.g. "2026-12-20T18:00:00+05:30". Leave empty until InteractUp confirms the date. */
  date: string;
  /** Minutes; used for the calendar file */
  durationMinutes: number;
  location: string;
};

export type Announcement = {
  id: string;
  label: string;
  /** Shown as written, e.g. "May 2026" */
  dateLabel: string;
  title: string;
  body: string;
  cta?: { label: string; href: string };
};

export type Stat = { value: number; suffix: string; label: string };

export type SiteContent = {
  name: string;
  tagline: string;
  description: string;
  hero: {
    /** Small mono line above the headline */
    caption: string;
    /** "Find your" + a pill around "voice", then a second coral line */
    headline: { lead: string; pill: string; line2: string };
    lead: string;
    proof: string[];
    /** Text that runs around the round sticker */
    badge: string;
    sceneHint: string;
  };
  mission: string;
  /** The closing block above the footer links */
  footer: { caption: string; closing: [string, string]; sub: string };
  stats: Stat[];
  contact: {
    phoneDisplay: string;
    /** Digits only with country code, used for wa.me and tel: links */
    phone: string;
    /** Leave empty to hide */
    instagram: string;
  };
  links: {
    whatsappCommunity: string;
    whatsappSpeakingGroup: string;
    whatsappContact: string;
    pitchDeckForm: string;
  };
};

export type Pillar = { title: string; body: string };

export type ImpactContent = {
  lead: string;
  metrics: { value: string; label: string; note: string }[];
  pillars: Pillar[];
  highlights: { tag: string; title: string; body: string }[];
  testimonials: { quote: string; name: string; role: string }[];
};

export type GalleryCategory = "talks" | "battles" | "videos" | "workshops";

export type GalleryItem = {
  id: string;
  type: "image" | "video";
  src: string;
  width?: number;
  height?: number;
  category: GalleryCategory;
  title: string;
  body: string;
};

export type ImmersionContent = {
  title: string;
  lead: string;
  facts: { label: string; value: string }[];
  ratePerStudentPerDay: number;
  dayOptions: number[];
  minCohort: number;
  cycle: { title: string; body: string }[];
  competencies: string[];
  workshops: { title: string; body: string; image?: string }[];
  /** sampleScores: 0 to 1 per dimension, drawn as an example profile */
  assessment: { body: string; dimensions: string[]; shortLabels: string[]; sampleScores: number[]; sampleNote: string };
  marketChallenge: { title: string; body: string; skills: string[] };
  evenings: { title: string; body: string }[];
  schedule: { title: string; days: string; body: string; upTo: number }[];
  included: string[];
  outcomes: string[];
  pathways: { title: string; body: string }[];
  pathwaysNote: string;
};

export type BrandsContent = {
  lead: string;
  audience: { value: string; label: string }[];
  formats: { title: string; body: string }[];
  steps: { title: string; body: string }[];
};

export type FoundersContent = {
  lead: string;
  launchpad: { title: string; body: string; points: { title: string; body: string }[] };
  initiativeIds: string[];
};

export type VolunteerContent = {
  lead: string;
  roles: { title: string; body: string }[];
  benefits: { title: string; body: string }[];
  steps: { title: string; body: string }[];
};

export type StreakLevel = { name: string; badge: string; tier: "bronze" | "silver" | "gold" };

export type GrowContent = {
  lead: string;
  rules: { title: string; body: string }[];
  levels: StreakLevel[];
  milestones: { id: string; label: string; template: string }[];
};

export type SpeakContent = {
  lead: string;
  seconds: number;
  topics: string[];
  fillerWords: string[];
  tips: string[];
};

type Tile = { title: string; body: string };

export type JourneyChapter = {
  id: "join" | "speak" | "circle" | "win" | "lead";
  short: string;
  title: string;
  body: string;
  cta: { label: string; href: string };
};

export type HomeContent = {
  heroSwitch: { label: string };
  journey: { title: string; lead: string; chapters: JourneyChapter[] };
  /** One big scroll-lit sentence; words in `highlight` turn coral */
  statement: { text: string; highlight: string[] };
  story: {
    title: string;
    lead: string;
    speak: Tile & { topic: string; sample: { label: string; value: string }[]; sampleNote: string };
    members: { body: string };
    batch: Tile;
    talks: Tile;
    streak: Tile;
    quiz: { title: string; options: string[] };
    circle: Tile;
    events: { title: string };
    campuses: { body: string };
    initiatives: Tile;
  };
  partners: { title: string; lead: string; college: Tile; brand: Tile; founder: Tile & { steps: string[] } };
};

export type QuizOption ={ id: string; label: string };

export type QuizContent = {
  questions: { id: "profile" | "priority" | "commitment"; question: string; options: QuizOption[] }[];
  /** Initiative ids to recommend for a priority. Missing priorities fall back to the profile list. */
  byPriority: Record<string, string[]>;
  byProfile: Record<string, string[]>;
  commitmentNotes: Record<string, string>;
};

/** Per-page story lines: one scroll-lit sentence per page, with the words that turn coral. */
export type PageStories = Record<"about" | "impact" | "volunteer" | "brands" | "founders", { statement: string; highlight: string[] }> & {
  /** Short lists used on inner pages */
  extras: {
    aboutHow: { title: string; body: string }[];
    speakSteps: { title: string; body: string }[];
    eventFormats: string[];
  };
};
