import site from "@/content/site.json";
import initiatives from "@/content/initiatives.json";
import events from "@/content/events.json";
import announcements from "@/content/announcements.json";
import roles from "@/content/roles.json";
import immersion from "@/content/immersion.json";
import impact from "@/content/impact.json";
import gallery from "@/content/gallery.json";
import partners from "@/content/partners.json";
import tools from "@/content/tools.json";
import home from "@/content/home.json";
import pages from "@/content/pages.json";
import type {
  Announcement,
  BrandsContent,
  EventItem,
  FoundersContent,
  GalleryItem,
  GrowContent,
  HomeContent,
  ImmersionContent,
  ImpactContent,
  Initiative,
  InitiativeCategory,
  PageStories,
  QuizContent,
  Role,
  SiteContent,
  SpeakContent,
  VolunteerContent,
} from "@/content/types";

// All site content lives in src/content/*.json so the InteractUp team can edit it without touching code.
export const siteContent = site as SiteContent;
export const initiativeList = initiatives as Initiative[];
export const eventList = events as EventItem[];
export const announcementList = announcements as Announcement[];
export const roleList = roles as Role[];
export const immersionContent = immersion as ImmersionContent;
export const impactContent = impact as ImpactContent;
export const galleryList = gallery as GalleryItem[];
export const brandsContent = partners.brands as BrandsContent;
export const foundersContent = partners.founders as FoundersContent;
export const volunteerContent = partners.volunteer as VolunteerContent;
export const speakContent = tools.speak as SpeakContent;
export const growContent = tools.grow as GrowContent;
export const quizContent = tools.quiz as QuizContent;
export const homeContent = home as HomeContent;
export const pageStories = pages as PageStories;

export const categoryLabel: Record<InitiativeCategory, string> = {
  speaking: "Public speaking",
  wellness: "Wellness",
  career: "Career",
  startup: "Startups",
  creative: "Creative",
  impact: "Social impact",
  campus: "For colleges",
};

export const categoryOrder = Object.keys(categoryLabel) as InitiativeCategory[];

export function getInitiative(id: string) {
  return initiativeList.find((item) => item.id === id);
}

export function getInitiatives(ids: string[]) {
  return ids.map(getInitiative).filter((item): item is Initiative => Boolean(item));
}

/** Links starting with "/" or "#" stay on this site; everything else opens in a new tab. */
export function isExternal(href: string) {
  return !href.startsWith("/") && !href.startsWith("#");
}

/** A wa.me link to the InteractUp team with a message ready to send. */
export function whatsappMessageLink(text: string) {
  return `https://wa.me/${siteContent.contact.phone}?text=${encodeURIComponent(text)}`;
}
