# Cohesive Analytics Website

Single-page static website for [cohesiveanalytics.ie](https://www.cohesiveanalytics.ie), built with Astro and Tailwind CSS v4, deployed to GitHub Pages.

## Stack

- **Framework**: Astro 7 (static output, zero JS runtime by default)
- **Styling**: Tailwind CSS v4 via `@tailwindcss/vite` (CSS-first `@theme` config in `src/styles/tailwind.css`)
- **Font**: Poppins (Google Fonts)
- **Analytics**: Google Analytics 4 (`G-E8VZJN47W1`) with GDPR cookie consent banner
- **Contact form**: `mailto:` (upgrade path to Formspree documented in `FORMSPREE.md`)

## Project Structure

```
cohesiveanalytics_ie/
├── astro.config.mjs           # Astro config (site URL, Tailwind Vite plugin)
├── package.json
├── tsconfig.json
├── public/
│   ├── images/                # Self-hosted site assets
│   │   ├── logo.png
│   │   ├── hero-boardroom.jpg
│   │   ├── arrow-sherpas.png
│   │   ├── arrow-challenges.png
│   │   ├── sticky-note.jpg
│   │   ├── paperwork-laptops.jpg
│   │   └── services-portrait.jpeg
│   └── favicon.ico
├── src/
│   ├── components/
│   │   └── Highlight.astro    # Hand-drawn scribble/circle text highlight (SVG draw animation)
│   ├── layouts/
│   │   └── Layout.astro       # Head, header (transparent→solid), cookie banner, GA4
│   ├── pages/
│   │   └── index.astro        # Single-page site (all sections)
│   └── styles/
│       └── tailwind.css       # Tailwind v4 entry + @theme palette
├── archive_backup/            # OFFLINE REFERENCE ONLY — never deploy (see .gitignore)
└── FORMSPREE.md               # Contact form upgrade instructions
```

## Page Sections (in order)

1. **Hero** — headline with animated scribble highlight + rounded boardroom photo
2. **Data Sherpas** — violet section, circle-highlight heading, two-column copy
3. **What We See and How We Help** — violet→salmon gradient section, sticky-note photo
4. **Data-driven businesses** — salmon section, paperwork photo
5. **Services** — white section, 4 service columns + portrait photo
6. **Get in Contact** — black section, contact form, email/phone/location/LinkedIn

## Palette (design tokens in `src/styles/tailwind.css`)

| Token | Value | Use |
|-------|-------|-----|
| `primary` | `hsl(273, 90%, 68%)` / `#b564f7` | Violet — dark sections, links |
| `accent` | `hsl(42.5, 100%, 67.6%)` / `#ffcf5a` | Golden yellow — highlights, buttons |
| `accent-soft` | `hsl(3.9, 70%, 82.7%)` / `#f2b8b4` | Salmon — light sections |
| `ink` / `paper` | black / white | Text & backgrounds |

## Development

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs to dist/
npm run preview   # serve the production build locally
```

## Deployment

The site deploys to GitHub Pages from a **separate clean repository** (no migration history,
no reference assets). See `DEPLOY.md` for the exact steps.

## Privacy & Security Notes

- No server-side code — minimal attack surface
- All third-party scripts (GA4, fonts) load asynchronously
- Cookie consent banner shown before analytics cookies are relevant (GDPR)
- Contact form uses `mailto:` — no data passes through third parties
