# InteractUp, reimagined

A new website for [InteractUp](https://www.interactup.in), a national youth NGO, built for the InteractUp Nexus National Hackathon 2026.

**Concept: One door, four paths.** Students, colleges, brands and founders each get their own route to what matters to them,
instead of a single long page of WhatsApp links and forms.

## Run it locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Edit the content
All text, numbers and links live in `src/content/`:
- `site.json`: headline stats and contact links
- `initiatives.json`: every initiative and its apply link
- `events.json`: competitions and workshops (add an ISO date to show it)
- `roles.json`: the four paths on the home page

## Stack
Next.js 16, TypeScript, Tailwind CSS v4, shadcn/ui, motion, lucide-react. Deployed on Vercel.
