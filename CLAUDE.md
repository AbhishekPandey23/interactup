# InteractUp Nexus: website reimagination

@AGENTS.md

## What this is
Abhishek's solo entry for the **InteractUp Nexus National Hackathon, Round 1 (Website Reimagination Challenge)** on Unstop.
Task: redesign, build and deploy a new website for InteractUp (a national youth NGO, current site https://www.interactup.in)
that InteractUp could adopt as its real site. Any tech and AI tools are allowed; they must be disclosed.

**Hard deadline:** Dec 12, 2026, 5:37 AM IST. **Our target:** submit on the evening of Dec 11.

## Concept: "One door, four paths"
Visitors pick who they are (Student, College, Brand, Founder) and the site shows the right next steps.
It replaces the current site's scattered WhatsApp links and ~10 Google Forms with one clear hub.
Differentiators vs. other entries: real partner-lead pages for colleges and brands (aims at the extra ₹50K
"adoption bonus"), a working AI Guide, and content editable in JSON without touching code.
Avoid the dark stage/spotlight/theatre look; several competing entries already use it.

## Stack
- Next.js 16 (App Router, Turbopack, Cache Components on) + TypeScript. Read node_modules/next/dist/docs before using unfamiliar APIs.
- Tailwind CSS v4, shadcn/ui (base-nova style, built on @base-ui/react: use `render` props, not Radix `asChild`)
- motion (`motion/react`) for animation, lucide-react icons
- Planned: Supabase for inquiry forms, Gemini API (free tier) for the AI Guide, Vercel hosting

## Structure
- `src/content/*.json`: ALL site copy and data (site stats and links, initiatives, events, roles). Edit content here, never hard-code it in components.
- `src/content/types.ts`: types for the JSON; `src/lib/content.ts`: typed exports
- `src/components/site/`: header, mobile nav, footer, page intro
- `src/components/home/`: home sections (hero, role picker, impact counters, initiatives and events previews, partner band)
- `src/app/<route>/page.tsx`: initiatives, events, guide, colleges, brands, impact

## Conventions
- Mobile-first: most students open the site on a phone. Check every page at 375px wide.
- Brand: warm coral primary (`--primary`), off-white background, Bricolage Grotesque headings, Geist body.
- Role accents: student orange, college indigo, brand emerald, founder amber.
- Keep pages static where possible (Cache Components): avoid `searchParams`/`cookies` in server components unless wrapped in `<Suspense>`.
- Run `npm run lint` and `npm run build` before every commit.

## Build plan (tick as done)
- [x] Day 1 (Dec 4/7): scaffold, theme, content JSON, Home (hero, role picker, impact counters, previews), page stubs
- [ ] Day 2: Initiatives filters (by category, `?category=` deep links) + detail sheet; Events with countdowns and Add to calendar (.ics)
- [ ] Day 3: For Colleges and For Brands pages, inquiry forms -> Supabase (server action), success states
- [ ] Day 4: AI Guide: chat route using Gemini, recommends initiatives from initiatives.json, drafts a WhatsApp join message; rule-based fallback
- [ ] Day 5: Impact + gallery, page transitions and scroll animations, full mobile pass
- [ ] Day 6: Lighthouse 90+, accessibility, SEO + OG images, deploy to Vercel
- [ ] Day 7: walkthrough video (2 to 3 min), documentation, tools and AI disclosure
- [ ] Day 8 (Dec 11): .docx with all links + Google Drive folder, check links logged out, submit on Unstop

## Round 1 submission needs
Live URL, GitHub repo, walkthrough video, project documentation, tools and AI disclosure: all in one .docx, plus a Google Drive folder.

## Open items
- Verify initiative list and form links with InteractUp's current site (the site claims 14+ initiatives; 9 are listed in initiatives.json).
- Real event dates for events.json.
- Read the "Round 1 Rules & Guidelines" (Unstop round page / WhatsApp group) for any extra format rules.
