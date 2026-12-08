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
- Tailwind CSS v4 with our own design tokens in `globals.css`. No UI kit (shadcn was removed): `src/components/ui/` holds our own Button/`buttonVariants`, Badge, Input, Textarea, Label, RadioGroup (native radios) and Dialog (native `<dialog>`). `cn()` in `src/lib/utils.ts` is clsx + tailwind-merge.
- Animation split: GSAP (`src/lib/gsap.ts` registers ScrollTrigger, SplitText, CustomEase, `useGSAP`) for scroll-triggered entrances (bento batch reveal, `SplitReveal` headings and leads, the scrubbed `ScrollStatement`) and the cursor tilt on glass tiles. Use the brand eases `iu.out`, `iu.pop`, `iu.inOut` (defined in gsap.ts), not built-in ones. `SectionHeader` animates by default; motion (`motion/react`) for the hero scroll link, parallax, count-ups and the role panel. Both only hide what is still below the fold. lucide-react icons.
- Page transitions: React `<ViewTransition>` in `app/template.tsx` (fade and rise; header anchored as `site-header`); initiative names morph from card to detail page. CSS in globals.css.
- Inner pages share the home page's language: `PageIntro` (pass `path` for the "(04/14)" marker and quarter dial, `caption`, and `pill` for the violet word), `SectionHeader` with `index` + `kicker` for numbered sections, `NumberTag` for numbered steps, and the closing footer line in `site.json` (`footer`). Page order for the markers lives in `PAGE_ORDER` in `nav-links.ts`.
- Inner-page storytelling kit in `src/components/site/`: `story.tsx` (`SplitIntro`, `PhotoStack`, `FactStrip`, `SpecList`, `StepTrack`), `section-rail.tsx` (fixed chapter rail for long pages; pass section ids), `marquee.tsx`. Page-specific scroll statements and short lists live in `src/content/pages.json`. Colleges-only pieces (cycle ring, radar, cohort planner) are in `src/components/colleges/`.
- Bento tiles (`src/components/home/bento.tsx`) are glass by default; used on home, /impact and /about. Wrap a bento section in `relative isolate` with `<GlowBackdrop />` so the glass has colour behind it.
- three + @react-three/fiber + @react-three/drei for the home hero only (`hero-scene.tsx`): loaded with `next/dynamic` after idle, skipped on no-WebGL / Save-Data / low-memory devices (CSS poster instead), paused off screen, 1x DPR on phones, still under reduced motion. Colours come from the `--path-*` tokens.
- Home tells the story in order: hero (centred headline with a violet pill word, path switch, 3D bubble stickers on the sides, rotating badge, dial with the 5 journey steps that turns on scroll: `hero.tsx`, `hero-controls.tsx`, `hero-dial.tsx`, `dial.tsx`), scroll-lit statement, pinned member journey with a turning dial and numbered tags (`journey.tsx`, stacks on phones and with reduced motion), bento, partners. Copy in `src/content/home.json` and `site.json` (hero). `Reveal`, `ParallaxImage`, `CountUp` in `src/components/motion/` keep server HTML visible (no hidden-until-JS content).
- Supabase (project omshnvxhetxjxoicpryx): `inquiries` table, insert-only for the publishable key; schema in `supabase/migrations/`. Server action `src/lib/inquiries.ts`; env vars in `.env.example`.
- GitHub: https://github.com/AbhishekPandey23/interactup (push `main`)
- Planned: Gemini API (free tier) for the AI Guide, Vercel hosting

## Structure
- `src/content/*.json`: ALL site copy and data. Edit content here, never hard-code it in components.
  site (stats, links, contact), initiatives (14), events, announcements, roles, immersion (colleges page),
  impact, gallery, partners (brands, founders, volunteer), tools (speaker booth, streak ladder, quiz).
  Links starting with `/` stay on the site; anything else opens in a new tab (`SmartLink`).
- `src/content/types.ts`: types for the JSON; `src/lib/content.ts`: typed exports and helpers
- `src/components/site/`: header, mobile nav (portalled dropdown), footer, nav map (`nav-links.ts`), section, page intro, SmartLink, FilterChip, InquiryForm (opens WhatsApp prefilled)
- `src/components/<area>/`: home, initiatives, events, guide (quiz), speak (booth + scoring), grow, impact (gallery), colleges (cost estimator)
- Routes (every section of the old one-page site has a home): `/`, `/about`, `/initiatives`, `/initiatives/[id]`, `/guide`, `/speak`, `/grow`, `/events`, `/impact`, `/colleges` (old immersion.html), `/brands`, `/founders`, `/volunteer`, `/join` (old application portal), `/contact`, `/privacy`, 404
- The old site's team login, leaderboard and admin console are deliberately NOT rebuilt in public.
- Images: `public/brand/logo.png`, `public/images/immersion/*` and `public/images/gallery/*` come from interactup.in. Gallery videos still load from interactup.in URLs.

## Conventions
- Mobile-first: most students open the site on a phone. Check every page at 375px wide.
- Look: NiceCrate-inspired (the owner's chosen reference, https://nicecrate.com/). Light grey dot-grid background, coral primary + violet second accent, tight Inter Tight headlines (-0.045em on h1/h2), Geist body, Geist Mono upper-case captions (`label-mono`), dark tab header, a measuring dial with numbered coral tags as the signature element. Avoid dark full-page themes.
- Role accents are theme tokens in globals.css: student `primary`, `college*` (indigo), `brand*` (emerald), `founder*` (amber), plus `success*`. Don't use raw Tailwind palette classes.
- Keep pages static where possible (Cache Components): avoid `searchParams`/`cookies` in server components unless wrapped in `<Suspense>`.
- Run `npm run lint` and `npm run build` before every commit.

## Build plan (tick as done)
- [x] Day 1 (Dec 4/7): scaffold, theme, content JSON, Home (hero, role picker, impact counters, previews), page stubs
- [x] Day 2 (Dec 8): full page map (all routes above, content refreshed from the live site), initiative filters with `?category=` + detail pages, events with countdown and .ics (shown once dates exist), quiz, speaker booth, streak ladder, LinkedIn post builder, gallery, cost estimator
- [x] Day 3 (Dec 8): inquiry forms save to Supabase (server action, honeypot, insert-only RLS) and hand off to WhatsApp; verified a real insert. Add the same two NEXT_PUBLIC_SUPABASE_* env vars on Vercel.
- [ ] Day 4: AI Guide: chat on `/guide` using Gemini, recommends initiatives from initiatives.json, drafts a WhatsApp join message; the quiz stays as the fallback
- [ ] Day 5: page transitions and scroll animations, full mobile pass
- [ ] Day 6: Lighthouse 90+, accessibility, SEO + OG images, deploy to Vercel
- [ ] Day 7: walkthrough video (2 to 3 min), documentation, tools and AI disclosure
- [ ] Day 8 (Dec 11): .docx with all links + Google Drive folder, check links logged out, submit on Unstop

## Round 1 submission needs
Live URL, GitHub repo, walkthrough video, project documentation, tools and AI disclosure: all in one .docx, plus a Google Drive folder.

## Open items
- Real event dates for events.json (countdown and Add to calendar appear automatically once set).
- Confirm with InteractUp: testimonials and impact numbers (taken from the live site's data), streak level names, volunteer benefits (the "20-Year Sovereign Board Fund" and profit-share claims were left out on purpose), Instagram URL (`site.json` contact.instagram, hidden while empty).
- Move gallery videos off interactup.in URLs (YouTube or Vercel Blob) before InteractUp switches domains.
- Read the "Round 1 Rules & Guidelines" (Unstop round page / WhatsApp group) for any extra format rules.
