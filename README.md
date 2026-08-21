# Yadhava Convention Centre — Website

Astro + TypeScript + Tailwind CSS v4 + React (for the Gallery lightbox and
Contact form) + GSAP/ScrollTrigger (for scroll reveals).

## Status: complete through Phase 10 of the build plan

- **Home** — Hero, Introduction, Venue Spaces, Occasions/Experiences,
  Venue Details, Gallery Preview, Testimonials, Location, Final CTA
- **About** — story / architecture / philosophy / facilities, editorial
  layout, closing CTA
- **Gallery** — full page with category filtering, fullscreen lightbox
  (keyboard arrows + Escape, touch swipe on mobile), lazy-loaded images
- **Contact** — enquiry form (name, phone, email, event type, date, guest
  count, message) plus phone/WhatsApp/email/address sidebar
- Navigation — transparent-over-hero, solidifies on scroll, full-screen
  mobile menu, official emblem integrated (sized only — no filters,
  gradients, or effects applied to the artwork)
- Footer with emblem, contact details, and site nav
- Scroll-triggered reveals via a single shared utility
  (`src/components/ui/ScrollReveal.astro`), fully disabled under
  `prefers-reduced-motion`
- SEO: per-page titles/descriptions, canonical URLs, Open Graph tags,
  `EventVenue` JSON-LD, sitemap (`@astrojs/sitemap`), `robots.txt`
- Production build verified clean (`astro build`), all 4 routes render,
  no unused dependencies

## Brand name

The site uses **Yadhava Convention Centre** consistently (page titles,
nav, footer, SEO metadata, JSON-LD). This is centralized in
`src/config/venue.ts` — change it in exactly one place if it needs to
change again.

## Official logo

`public/media/logo/yadhava-emblem.png` is the supplied artwork, used
as-is (original proportions and colors, no redesign, no filters/effects)
in the Navigation and Footer. Swap the file at that path to update it
sitewide.

## Replacing placeholders before launch

Search the codebase for `PLACEHOLDER` — the main places are:

- `src/config/venue.ts` — phone, WhatsApp, email, address, Google Maps
  link, `venueDetails` (capacities), `testimonials`, and the hero media
  asset
- `public/media/placeholders/*.svg` — every one of these stands in for a
  real photograph; replace the file at the same path (keep the filename)
  and no component code needs to change
- `src/pages/about.astro` — the venue's real history, architecture
  credit, and philosophy statement are flagged inline
- `src/components/ContactForm.tsx` — currently submits via `mailto:` as
  a zero-backend fallback; wire up a real form handler (Formspree,
  Getform, or a small serverless function) before launch
- `astro.config.mjs` — `site` is a placeholder production domain

## Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build
npm run preview
```

## Deploying to Vercel

The project is a standard static Astro site (`output: "static"`, the
default) — connect the repo in Vercel with no extra configuration
needed. Build command `npm run build`, output directory `dist`.
