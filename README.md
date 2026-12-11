# Sai Nikhil — Portfolio

Personal website of [Sai Nikhil](https://iamsainikhil.com):
**Build. Ship. Automate.**

Software engineer by trade, tinkerer by nature. This site is where the
work lives — projects with their stories, field notes on engineering,
and a résumé that keeps moving.

## What's here

- **Home** — hero, current explorations, selected projects, winding
  career timeline, latest notes, and a working contact form
- **Projects** — live project cards with scrollable full-page
  screenshots and tech-logo chips; each project has a detail page with
  its story, functional likes, and approved comments
- **Notes** — a blog sourced from Prismic with search, category/tag
  archives, an RSS feed (`/feed.xml`), and a reading-progress ribbon
  with a completion confetti burst
- **About & Résumé** — stack cards with real brand logos and values;
  the Résumé adds the winding timeline

Everything is data-driven: projects from Firestore, notes from
Prismic. Motion is throughout — scroll reveals, a custom
spring-trailing cursor that adapts its colour to the surface beneath
it (and shows labels like “View” / “Read” on cards), a WebGL hero
blob with a static fallback, and reduced-motion support. Open
DevTools for a small surprise.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4, shadcn/ui (Base UI primitives) |
| Motion | Motion (`motion/react`), React Three Fiber + Three.js (hero) |
| Content | Firebase/Firestore (projects, contact), Prismic (notes) |
| Icons | Lucide, Simple Icons (tech brand logos) |
| Fonts | Cabinet Grotesk (display), Satoshi (body), Brittney (script) via Fontshare; Fira Code (mono, ligatures) self-hosted via `next/font` |
| Hosting | Vercel |

## Getting started

Prerequisites: Node.js 20 LTS or newer.

```bash
npm install
cp .env.example .env.local   # fill in the values below
npm run dev                  # http://localhost:3000
```

| Script | Description |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |

## Environment variables

Copy `.env.example` to `.env.local` for local development, and set the
same values in Vercel for production.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_FIREBASE_*` | Firebase web config (API key, auth domain, project id, storage bucket, sender id; app id and measurement id optional) |
| `PRISMIC_REPOSITORY_NAME` | Prismic repository name for the notes |
| `PRISMIC_ACCESS_TOKEN` | Server-only Prismic token (leave empty for a public repository) |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL used for metadata |
| `NEXT_PUBLIC_RESUME_URL` | Optional direct link to the hosted CV; download buttons fall back to email when unset |

The `NEXT_PUBLIC_FIREBASE_*` values are public client identifiers, not
secrets, but they live in env so they can differ per environment.
Every data fetch degrades gracefully (empty/null) when env is missing,
so the site builds and renders before any backend is configured.

## Data sources

**Firestore** (`src/lib/data/firestore.ts`, `src/lib/firebase/`)

- `about-card` — education/role cards on About and Résumé
- `projects` — projects shown across the site (`display == true`),
  each with `projects/{id}/story`, `projects/{id}/likes` and approved
  `projects/{id}/comments` subcollections
- `contact` — write-only collection behind the contact form

**Prismic** (`src/lib/prismic/`)

- `article`, `category`, and `author` custom types
- Articles ordered newest-first; routes resolve to `/blog/:uid`,
  `/blog/category/:uid`, and `/blog/tag/:uid`
- Preview support via `/api/preview` and the Prismic toolbar
- `/feed.xml` is generated from the latest articles — notes are
  followed over RSS, not a mailing list

## Project structure

```
src/
  app/            Routes: home, about, resume, projects, blog, feed, manifest
  components/     UI, hero/cursor/timeline/marquee, Prismic slice renderer
  lib/
    data/         Firestore server queries
    prismic/      Prismic client, queries, and document types
    firebase/     Firebase client config and document types
    content.ts    Static copy, skills, experience, tech-logo mapping
    site.ts       Site name, socials, and navigation
public/
  tech/           Self-hosted brand logos (Simple Icons CDN gaps)
  logo-lockup*.svg, avatar.png, og-image.png   Brand assets
```

## Deployment

Deployed on Vercel at [iamsainikhil.com](https://iamsainikhil.com).
`next.config.ts` also carries the apex-domain routing for sibling
apps, so their paths keep working under this domain:

| Path | Behaviour |
|---|---|
| `/qr-canvas/*`, `/short-links/*` | Rewritten to their own deployments |
| `/weather-react/*`, `/trimtube/*` | Redirected to their own deployments |

## Brand assets

The blob logo (sage organic blob, terracotta centre with code
brackets, gold node) lives in `src/components/logo.tsx` and
`src/app/icon.svg`. Ready-made assets for profiles and shares are in
`public/`: `avatar.png`, `logo-lockup.svg`,
`logo-lockup-stacked.svg`, `og-image.png`, plus the full favicon set
(`favicon.ico`, `apple-touch-icon.png`, `icon-192.png`).

## Contact

- Email: hello@iamsainikhil.com
- GitHub: [@iamsainikhil](https://github.com/iamsainikhil)
- LinkedIn: [linkedin.com/in/iamsainikhil](https://linkedin.com/in/iamsainikhil)
- Twitter/X: [@iamsainikhil](https://twitter.com/iamsainikhil)

Built and maintained by Sai Nikhil.
