# Resido – Real Estate Website

A **Next.js + React + Tailwind CSS + Framer Motion** rebuild inspired by the [Resido ThemeForest theme](https://themeforest.net/item/resido-real-estate-wordpress-theme/31804443), matching the official demo at [resido-v2.smartdemowp.com](https://resido-v2.smartdemowp.com/).

## Design fidelity

- **Primary color:** `#1E73BE` (from Resido demo)
- **Typography:** Jost (headings) + Mulish (body) — same as the WordPress theme
- **Layout:** Hero search, How It Works, property cards, location cards, testimonials, pricing, compare CTA
- **Images:** Loaded from the official Resido demo CDN
- **Animations:** Framer Motion scroll reveals, hover lifts, testimonial carousel, page transitions

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home Layout 1 (default demo layout) |
| `/home-2` | Alternate hero – centered search bar |
| `/home-3` | Alternate hero – full-bleed image with inline search |
| `/listings` | Property grid / list view |
| `/listings/[slug]` | Single property detail |
| `/agents` | Agents listing |
| `/agents/[slug]` | Single agent profile |
| `/agencies` | Agencies listing |
| `/locations` | Browse by city |
| `/compare` | Compare up to 3 properties |
| `/pricing` | Pricing packages |
| `/blog` | Blog grid |
| `/blog/[slug]` | Blog article |
| `/contact` | Contact form |

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Tech stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS 4
- Framer Motion
- TypeScript
- Lucide React icons
