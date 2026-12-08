export type NavLink = { href: string; label: string };

/** Shown in the desktop header. Keep to six or fewer. */
export const primaryNav: NavLink[] = [
  { href: "/initiatives", label: "Initiatives" },
  { href: "/events", label: "Events" },
  { href: "/speak", label: "Speaker booth" },
  { href: "/colleges", label: "Colleges" },
  { href: "/brands", label: "Brands" },
  { href: "/about", label: "About" },
];

/** The full map, used by the mobile menu and the footer. */
export const navGroups: { title: string; links: NavLink[] }[] = [
  {
    title: "Get involved",
    links: [
      { href: "/initiatives", label: "Initiatives" },
      { href: "/events", label: "Events and news" },
      { href: "/guide", label: "Find your circle" },
      { href: "/speak", label: "Speaker booth" },
      { href: "/grow", label: "Streaks and certificates" },
      { href: "/volunteer", label: "Volunteer" },
    ],
  },
  {
    title: "Partner with us",
    links: [
      { href: "/colleges", label: "For colleges" },
      { href: "/brands", label: "For brands" },
      { href: "/founders", label: "For founders" },
    ],
  },
  {
    title: "InteractUp",
    links: [
      { href: "/about", label: "About us" },
      { href: "/impact", label: "Impact and gallery" },
      { href: "/join", label: "All forms and links" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

/** Every page in site order, for the "(04/15)" place marker at the top of inner pages. */
const PAGE_ORDER = [
  "/about",
  "/initiatives",
  "/events",
  "/guide",
  "/speak",
  "/grow",
  "/impact",
  "/colleges",
  "/brands",
  "/founders",
  "/volunteer",
  "/join",
  "/contact",
  "/privacy",
];

export function pageNumber(path: string) {
  const index = PAGE_ORDER.findIndex((p) => path === p || path.startsWith(`${p}/`));
  if (index < 0) return null;
  const pad = (n: number) => String(n).padStart(2, "0");
  return { number: pad(index + 1), label: `${pad(index + 1)}/${pad(PAGE_ORDER.length)}` };
}

export function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
