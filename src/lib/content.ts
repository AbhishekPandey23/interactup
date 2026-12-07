import site from "@/content/site.json";
import initiatives from "@/content/initiatives.json";
import events from "@/content/events.json";
import roles from "@/content/roles.json";
import type { EventItem, Initiative, Role, SiteContent } from "@/content/types";

// All site content lives in src/content/*.json so the InteractUp team can edit it without touching code.
export const siteContent = site as SiteContent;
export const initiativeList = initiatives as Initiative[];
export const eventList = events as EventItem[];
export const roleList = roles as Role[];
