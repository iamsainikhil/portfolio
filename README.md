# Sai Nikhil — Portfolio

<p align="center">
  <img src="assets/portfolio-architecture.svg" alt="iamsainikhil.com — Portfolio architecture and design system diagram" width="100%">
</p>

## What's here

- **Home** — WebGL hero, selected projects, the “How I Build” sage band
  with an animated Spec → Ship loop, latest notes, an accordion career
  timeline, and a working contact form
- **Projects** — search + tag filters over live project cards with
  scrollable full-page screenshots; each project has a detail page with
  its story, one toggleable emoji reaction per visitor, and live
  moderated comments
- **Blog (Notes)** — posts from Prismic with search, tag filters, a
  featured guide, category/tag archives, an RSS feed (`/feed.xml`),
  live reactions and comments on each note, a reading-progress ribbon,
  and a completion confetti burst
- **About** — the short version beside an interactive “Tinkerer
  Workbench” (filterable homelab/life inventory), closing with
  Where-to-next cards
- **Résumé** — impact stats (including live GitHub counts), experience
  timeline, “Tools are seeds” stack panels, education, milestones
  (including peer-reviewed publications), and a closing CTA
- **404** — Lottie-animated page-not-found (same animation asset as
  short-links/qr-canvas), also shown for missing blog posts and
  projects, with Go home / Go back actions
- **Offline** — Lottie-animated full-screen overlay that appears when
  the browser loses connectivity after visiting, then clears itself
  when the connection returns

Everything is data-driven: projects from Firestore, notes from Prismic.
Motion is throughout — scroll reveals, a custom spring-trailing cursor
that adapts its colour to the surface beneath it (with labels like
“View” / “Read” on cards), a gated WebGL hero blob with a static
fallback, view transitions, and reduced-motion support. Open DevTools
for a small surprise.

**Dark mode** — a stepped obsidian token system in `globals.css`
(canvas → surface → elevated, calm sage/rust bands, retuned accents).
Defaults to the OS colour scheme, with a manual toggle in the header
that persists to `localStorage`.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4, shadcn/ui (Base UI primitives) |
| Motion | Motion (`motion/react`), React Three Fiber + Three.js (hero), `lottie-react` (404 + offline overlay) |
| Content | Firebase/Firestore (projects, reactions, comments, contact), Prismic (blog posts) |
| Avatars | DiceBear v11 (lazily loaded `@dicebear/styles` definitions, animated styles supported) |
| Icons | Lucide, Simple Icons (tech brand logos), Twemoji (reaction images) |
| Fonts | Rubik (display + body) and Victor Mono (mono, ligatures), both variable and self-hosted via `next/font` |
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
| `PRISMIC_REPOSITORY_NAME` | Prismic repository name for the blog posts |
| `PRISMIC_ACCESS_TOKEN` | Server-only Prismic token (leave empty for a public repository) |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL used for metadata |
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` | Optional reCAPTCHA Enterprise (Google Cloud Fraud Defense) web key for Firebase App Check; App Check is skipped when empty |

The `NEXT_PUBLIC_FIREBASE_*` values are public client identifiers, not
secrets, but they live in env so they can differ per environment.
Every data fetch degrades gracefully (empty/null) when env is missing,
so the site builds and renders before any backend is configured.

## Data sources

**Firestore** (`src/lib/data/firestore.ts`, `src/lib/firebase/`)

- `about-card` — education/role cards on About and Résumé
- `projects` — projects shown across the site (`display == true`),
  each with a `projects/{id}/story` subcollection
- `reactions` — emoji counts per project or note, as a `counts` map
  (one reaction per visitor per page, toggleable or switchable)
- `comments` — every new comment across projects and notes
  (`pagePath`, `approved: false` until moderated; approved comments
  and reaction counts update live in the browser)
- `contact` — write-only collection behind the contact form

Legacy approved comments under `projects/{id}/comments` and
`articles/{uid}/comments` still render. The canonical security rules
live in [`firestore.rules`](firestore.rules) at the repo root, and the
moderation workflow is documented in
[`docs/firebase-engagement.md`](docs/firebase-engagement.md).

**Prismic** (`src/lib/prismic/`)

- `article`, `category`, and `author` custom types
- Articles ordered newest-first; routes resolve to `/blog/:uid`,
  `/blog/category/:uid`, and `/blog/tag/:uid`
- Preview support via `/api/preview` and the Prismic toolbar
- `/feed.xml` is generated from the latest articles — posts are
  followed over RSS, not a mailing list

## Project structure

```
src/
  app/            Routes: home, about, resume, projects, blog, feed, sitemap, manifest, 404 (not-found)
  components/     Header/footer/cursor, hero visuals, build loop, workbench,
                  timelines, engagement (reactions, comments, avatar
                  picker), search/filter listings, Prismic slice renderer, ui/
  lib/
    data/         Firestore server queries
    prismic/      Prismic client, queries, and document types
    firebase/     Firebase client config and document types
    content.ts    Static copy, skills, experience, tech-logo mapping
    site.ts       Site name, socials, and navigation
    engagement.ts Reaction definitions and page keys
    avatar.ts     DiceBear avatar generation (lazy-loaded client-side)
    avatar-options.ts  Stored avatar option parsing (lightweight)
public/
  404-error.json  Lottie animation for the 404 page (shared with short-links/qr-canvas)
  tech/           Self-hosted brand logos (Simple Icons CDN gaps)
  reactions/      Twemoji SVGs for the reaction cluster
  logo-lockup*.svg, avatar.png, og-image.png   Brand assets
firestore.rules   Firestore security rules (deployed separately, see below)
firebase.json     Firebase CLI config, points at firestore.rules
.firebaserc       Default Firebase project for the CLI
```

## Deployment

Deployed on Vercel at [iamsainikhil.com](https://iamsainikhil.com).
`next.config.ts` also carries the apex-domain routing for sibling
apps, so their paths keep working under this domain:

| Path | Behaviour |
|---|---|
| `/qr-canvas/*`, `/short-links/*` | Rewritten to their own deployments |
| `/weather-react/*`, `/trimtube/*` | Redirected to their own deployments |

The retired blog subdomain `blog.iamsainikhil.com` redirects here:
`/` to `/blog`, `/article/:uid` to `/blog/:uid`,
`/category/:uid` to `/blog/category/:uid`, and `/tag/:uid` to
`/blog/tag/:uid`.

**Firestore rules** are deployed separately from the app. Vercel does
not publish them. From the repo root, after a one-time
`firebase login`:

```bash
firebase deploy --only firestore:rules
```

(or `npx firebase-tools deploy --only firestore:rules` without a
global install). `firebase.json` points the CLI at the committed
`firestore.rules`. No composite index is required for the comments
query: its two equality filters merge the automatic single-field
indexes. Service-account keys are never committed (gitignored).

## Brand assets

The blob logo (sage organic blob, terracotta centre with code
brackets, gold node) lives in `src/components/logo.tsx`. Ready-made
assets for profiles and shares are in `public/`: `avatar.png`,
`logo-lockup.svg`, `logo-lockup-stacked.svg`, `og-image.png`, plus the
dedicated favicon set (`favicon.svg`, `favicon-96x96.png`,
`favicon.ico`, `apple-touch-icon.png`) and PWA icons
(`web-app-manifest-192x192.png`, `web-app-manifest-512x512.png`,
`site.webmanifest`).

## Contact

- Email: hello@iamsainikhil.com
- GitHub: [@iamsainikhil](https://github.com/iamsainikhil)
- LinkedIn: [linkedin.com/in/iamsainikhil](https://linkedin.com/in/iamsainikhil)
- Twitter/X: [@iamsainikhil](https://twitter.com/iamsainikhil)

Built and maintained by Sai Nikhil.
