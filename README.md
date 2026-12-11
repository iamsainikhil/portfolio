# portfolio

The new portfolio of Sai Nikhil Bheemanathini — Next.js (App Router,
TypeScript, Tailwind CSS v4 + shadcn/ui) deployed on Vercel at
<https://iamsainikhil.com>. This repo replaces the temporary
`iamsainikhil-gateway` shim and the Angular site at the apex; the
Angular site survives as a frozen archive (below).

## Design, motion & interaction

The UI implements the Superdesign drafts in
[`docs/superdesign-revamp-plan.md`](docs/superdesign-revamp-plan.md)
(reference HTML in `docs/superdesign/reference/`): warm cream/paper
theme with terracotta/sage/gold tokens, Cabinet Grotesk + Satoshi +
Brittney + JetBrains Mono (Fontshare), Lucide icons, and shadcn/ui
components (`src/components/ui/`) themed through CSS variables in
`src/app/globals.css`.

Motion is provided by the `motion` package (scroll reveals,
entrance choreography, `reducedMotion="user"`), the pointer is a
custom spring-trailing cursor on fine-pointer devices
(`src/components/custom-cursor.tsx`, native cursor restored over form
fields), and the hero blob is a lazy-loaded React Three Fiber/WebGL
shader scene (`src/components/hero-webgl.tsx`) with static SVG/CSS
decorations as the no-WebGL/reduced-motion fallback. All of it serves
live Firestore/Prismic data — see the plan's §2 for how draft
placeholder content was mapped to real collections.

## Data sources (ported from the old sites)

### Firebase / Firestore — project `iamsainikhil-portfolio`

The old Angular portfolio read everything from Firestore with the web
SDK. The same project and collections are used here, queried from
Server Components in `src/lib/data/firestore.ts`:

| Collection | Old Angular service | New function |
|---|---|---|
| `about` | `AboutService.getAboutData()` | `getAbout()` |
| `about-card` | `AboutService.getAboutCardData()` | `getAboutCards()` |
| `skills` | `SkillsService.getSkillsData()` | `getSkills()` |
| `achievements` (`display == true`) | `AchievementsService` | `getAchievements()` |
| `avatars` | `AvatarService` | `getAvatars()` |
| `projects` (`display == true`, `orderBy dateAdded desc`) | `ProjectsService.getProjectsData()` | `getProjects()` |
| `projects/{id}` | `ProjectsService.getProjectData()` | `getProject(id)` |
| `projects/{id}/story` | `ProjectsService.getStoryData()` | `getProjectStory(id)` |
| `projects/{id}/likes` | `LikesCommentsService` | `getProjectLikes(id)` |
| `projects/{id}/comments` (`approved == true`) | `LikesCommentsService` | `getApprovedProjectComments(id)` |
| `contact` (write) | `ContactService.addData()` | contact form (`src/components/contact-form.tsx`) |

Notes are followed via RSS (`/feed.xml`, generated from Prismic), not a
mailing list — there is intentionally no email subscription.

Document types live in `src/lib/firebase/types.ts` (ported from
`iamsainikhil.github.io/src/app/shared/models/`, plus fields the old
templates used but the model classes omitted: `Project.tags`,
`Project.githubUrl`, `Project.imageUrl`, `Achievement.display`).
Firestore Timestamps are normalized to ISO strings in the data layer.

Writes go through the browser client (`src/lib/firebase/client.ts`,
Firebase JS SDK v12 — same major version as `qr-canvas`/`short-links`).
Note differences from the old app: the contact form no longer enriches
submissions with ipinfo.io location data, and there is no Admin SDK /
service-account setup because nothing here needs to bypass the
security rules (all reads are the same public reads the Angular app
made). If rules or auth requirements change, add an Admin SDK layer
then — the `firebase-admin` env pattern in `qr-canvas/src/lib/
firebaseAdmin.ts` is the reference.

### Prismic — repository `iamsainikhil-blog`

The old `blog/` app used the legacy `prismic-javascript` v3 +
`prismic-reactjs` with the Pages Router. This scaffold uses the modern
`@prismicio/client` + `@prismicio/next` + `@prismicio/react` with the
App Router:

- `src/lib/prismic/client.ts` — client factory (repository name +
  server-only access token from env), route resolver
  (`article → /blog/:uid`, `category → /blog/category/:uid`,
  `tag → /blog/tag/:uid`), automatic previews.
- `src/lib/prismic/types.ts` — custom types ported from
  `blog/schemas/{article,category,author}.json`, including the legacy
  slice zone (`text`, `content`, `code`, `alert`, `image`, `banner`,
  `embed`, `meta_information`, `raw_text`).
- `src/lib/prismic/queries.ts` — articles ordered by
  `my.article.created desc` (same ordering as the old blog index),
  by-UID fetch, category/tag listings, author/category link resolution.
- `src/components/article-body.tsx` — minimal slice renderer; unknown
  slices render nothing rather than crashing. Port richer slice
  components from `blog/slices/` as the design matures.
- `src/app/api/preview` + `exit-preview` route handlers and the
  `<PrismicPreview>` toolbar in the root layout.

Gotcha inherited from the blog: its `.env` defines
`PRISMIC_ACCESS_TOKEN` but its code reads `PRISMIC_TOKEN`, so the old
blog likely ran token-less against a public repository. This scaffold
standardizes on **`PRISMIC_ACCESS_TOKEN`** (server-only, never
`NEXT_PUBLIC_`). Leave it empty if the repository stays public.

## Environment

Copy `.env.example` to `.env.local` for local dev, and set the same
values in Vercel (Project Settings → Environment Variables):

- `NEXT_PUBLIC_FIREBASE_*` — from `iamsainikhil.github.io/src/
  environments/environment.ts`. That old config has no
  `appId`/`measurementId`; both are optional here.
- `PRISMIC_REPOSITORY_NAME`, `PRISMIC_ACCESS_TOKEN` — from `blog/.env`.

Every data function degrades gracefully (null/[]) when env is missing,
so the site builds and renders empty sections instead of crashing —
useful for a first deploy before env vars are set.

## Routing on the apex domain

Ported from `iamsainikhil-gateway/vercel.json` into `next.config.ts`:

| Path | Behaviour |
|---|---|
| `/`, `/about`, `/resume`, `/blog/*`, `/projects/*` | This app |
| `/qr-canvas`, `/qr-canvas/*` | Rewrite → `qrcanvas.vercel.app/qr-canvas/*` |
| `/short-links`, `/short-links/*` | Rewrite → `short-links-iamsainikhil.vercel.app/short-links/*` |
| `/weather-react`, `/weather-react/*` | Temporary redirect → its Vercel deployment |
| `/trimtube`, `/trimtube/*` | Temporary redirect → its Vercel deployment |

## Archive

`iamsainikhil.github.io` (Angular v1) is frozen and stays live at
<https://iamsainikhil.github.io/> (`noindex`). Do not rename/delete
that repo — the name is the URL. Its committed artifacts were patched
to use `<base href="/">` so it works standalone now that the apex
moved to Vercel; details in that repo's README. Do not rebuild it
lightly, and never with an absolute apex base-href.

## Develop

```bash
npm install
npm run dev    # http://localhost:3000
npm run build
npm run start
```

## Cutover checklist

1. Set env vars (above) locally; verify home, `/about`, `/resume`,
   `/projects`, `/projects/<id>`, `/blog`, `/blog/<uid>` render real data.
2. Push this repo, import it in Vercel as its own project, verify on
   the `*.vercel.app` URL.
3. Move `iamsainikhil.com` + `www` from the **gateway** Vercel project
   to this project (DNS already points at Vercel — no registrar
   changes). Set `www → apex`.
4. Confirm `https://iamsainikhil.github.io/` still serves v1.
5. Keep the gateway project ~1–2 weeks as rollback, then archive the
   `iamsainikhil-gateway` repo.

## Before launch — decide

- Legacy v1 routes: `/resume` and `/projects` are rebuilt here;
  `/contact` lives as the home page's `#contact` section. Still open:
  `/privacy-policy` — rebuild, redirect to the archive
  (`https://iamsainikhil.github.io/privacy-policy`), or let it 404.
- Set `NEXT_PUBLIC_RESUME_URL` to the hosted CV file for the resume
  page's download buttons; otherwise they fall back to email.
- Prismic previews: register this deployment's preview URL in the
  Prismic repository settings if you use the toolbar.
- Firestore rules/indexes: the `(display, dateAdded)` composite query
  worked on the old site, so the index should exist; the data layer
  falls back to in-memory sorting if it doesn't.
