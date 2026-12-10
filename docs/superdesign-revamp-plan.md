# Superdesign Revamp — Implementation Plan

**Source designs (Superdesign project `68b74741-6efe-4dba-a1e4-605424fd9c13`):**

| Draft | Draft ID | Version | Reference HTML (in this repo) | Target route |
|---|---|---|---|---|
| Sai Nikhil — Connected Portfolio Navigation | `69d525e5-c4a6-4cc0-ab54-8c71d3650495` | v3 | `docs/superdesign/reference/connected-home.html` | `/` |
| About — Sai Nikhil | `c249ac20-fb7c-4afc-ba00-2897b70aa7c6` | v1 | `docs/superdesign/reference/about.html` | `/about` (new) |
| Notes & Blog — Sai Nikhil | `7a8fcdd5-54c0-4861-9f44-d5bb681f618a` | v1 | `docs/superdesign/reference/blog.html` | `/blog` |
| Sai Nikhil — Resume & CV | `6787fce8-a136-4a01-b4de-e85b4f8ba4b4` | v1 | `docs/superdesign/reference/resume.html` | `/resume` (new) |

Also in the project but **not** part of this revamp: `NOVA.EXE // Creative
Technologist` and `Alex Morgan — Creative Engineer` (inspiration drafts
for other personas).

Fetched design state for future Superdesign iterations is recorded in
`.superdesign/resume.json` (targets `/`, `/about`, `/blog`, `/resume` with
context files + fingerprints). The reference HTML files are design
exports for offline comparison — they are **not served** by the app.

> **Status:** plan only (revised to add animation/custom-cursor/WebGL and
> shadcn/ui decisions). No UI code has been changed yet. Implement in
> the phases below; each phase ends with the verification step noted.

---

## 1. Design system extracted from the drafts

### 1.1 Colour tokens (identical in all four drafts)

| Token | Hex | Role in design |
|---|---|---|
| `cream` | `#F5EFE5` | Page ground |
| `paper` | `#FBF8F1` | Card / raised surface |
| `terracotta` | `#C96F52` | Primary accent, CTAs, highlights |
| `clay` | `#A84F3B` | Darker terracotta (hover/depth) |
| `sage` | `#91A889` | Soft organic accent shapes |
| `moss` | `#526B53` | Deep green (headings accents, dark sections) |
| `gold` | `#C39A4A` | Small highlights, script accents |
| `ink` | `#28342D` | Body text |
| `muted` | `#768076` | Secondary text |

This is a **full inversion of the current dark theme** (`neutral-950`
ground, `neutral-100` text). Every page/component class must be
restyled; there is no dark-mode variant in the drafts.

### 1.2 Typography

Loaded in the drafts via Fontshare:
`https://api.fontshare.com/v2/css?f[]=satoshi@400,500,600,700&f[]=cabinet-grotesk@500,700,800&f[]=brittney@400&f[]=jetbrains-mono@400,500&display=swap`

| Token | Family | Used for |
|---|---|---|
| `display` | Cabinet Grotesk 500/700/800 | Headings |
| `body` | Satoshi 400–700 | Body text |
| `script` | Brittney | Small handwritten annotations/sign-off accents |
| `mono` | JetBrains Mono 400/500 | Eyebrow labels, meta rows (year/category/read-time) |

Implementation note: Cabinet Grotesk / Satoshi / Brittney are Fontshare
families (not on Google Fonts), so `next/font/google` only covers
JetBrains Mono. First implementation: load the exact Fontshare
stylesheet with a `<link>` in the root layout (same URL/weights as the
drafts) and expose families through Tailwind v4 `@theme`
(`--font-display` etc.). Self-hosting woff2 via `next/font/local` is a
later optimisation, not a phase-1 blocker.

### 1.3 Shape, imagery, motion

- No photography (`<img>` count is **0** in all drafts). Visual interest
  comes from organic SVG blobs/arches/rings inline, sage/moss/terracotta
  soft shapes, dashed “stitched” borders, and large pills.
- Radii are large and soft: cards `rounded-[2rem]`-ish, pills everywhere
  (`rounded-full` is the most-used radius class), organic asymmetric
  blob radii in decorations.
- Icons are **Lucide** names delivered via Iconify web component
  (`lucide:arrow-up-right` ×10 on home, `sparkles`, `leaf`, `orbit`,
  `heart-handshake`, `download`, `search`, `code-2`, `layers-3`,
  `pen-tool`, `server`, `monitor-smartphone`, `wrench`, `compass`,
  `graduation-cap`, `globe-2`, `rocket`, `users`, `badge-check`,
  `map-pin`, `mail`, `arrow-down/right`).
  → Implement with **`lucide-react`** (new dependency; static inline
  SVG, SSR-safe) instead of the Iconify runtime. Some names changed in
  current lucide (`code-2`→`code-xml`, `layers-3`→`layers`, `globe-2`→`earth`) —
  verify against the installed package at implementation time.
- The drafts only contain CSS hover transitions, but the live site adds
  a motion layer on top (see §1.4): scroll reveals, hero entrance,
  a custom dynamic cursor, and one WebGL hero scene — all with
  `prefers-reduced-motion` and touch/no-WebGL fallbacks.

---

### 1.4 Animation, custom cursor & WebGL (added requirements)

**Animation library — Motion, not legacy Framer Motion.** Use the
`motion` package (Framer Motion's successor; `import { motion } from
"motion/react"` — already the pattern in `short-links`). Roles:

- **Scroll reveals:** a small `Reveal` client wrapper
  (`src/components/motion-reveal.tsx`) using `whileInView` (fade + rise,
  `viewport={{ once: true, margin: "-80px" }}`) for section headings,
  cards, and list items. Server Components render content; client
  wrappers animate it — data fetching stays on the server.
- **Entrance choreography:** staggered hero (eyebrow → title lines →
  subcopy → CTAs → WebGL canvas fade-in) via `variants`.
- **Micro-interactions:** cheap hovers stay CSS (arrow slides, card
  lift); Motion handles layout/presence animation (mobile menu) and tap
  feedback on buttons.
- **Reduced motion is mandatory:** wrap the app in
  `<MotionConfig reducedMotion="user">`; CSS transitions/animations get
  a `prefers-reduced-motion` media-query shutdown in `globals.css`.
- Optional later: `src/app/template.tsx` route fade/slide between pages
  (new instance per navigation in App Router) — only if it doesn't hurt
  perceived performance (phase 6 call).

**Custom dynamic pointer cursor** (`src/components/custom-cursor.tsx`,
mounted once in the root layout):

- **Desktop-fine-pointer only.** Rendered/enabled solely when
  `matchMedia("(pointer: fine)")` matches; touch devices get the native
  cursor untouched (component returns `null`, no listeners).
- **Look & state machine:** instant terracotta dot + trailing ring
  lagging via Motion springs (`useMotionValue` + `useSpring`, single
  `requestAnimationFrame`, transform-only). Ring scales up over
  links/buttons; over elements with `data-cursor="View"` /
  `data-cursor="Read"` (project/article cards) it expands into a small
  filled pill showing that label. Colours from the design tokens
  (terracotta dot, moss ring, paper label text).
- **Native cursor handling:** hide the native cursor
  (`cursor: none` on `html` via a toggled class) **only** while the
  custom cursor is active, and restore it over form fields
  (`input, textarea, select, [contenteditable]`) where a text caret /
  I-beam matters — detected on `mouseover` via `closest(...)`.
- **Edge cases:** fade/scale out on `pointerleave` of the window and on
  `visibilitychange`; full cleanup on unmount; with reduced motion,
  render a static dot that follows without lag/trail (or disable
  entirely — decide in phase 1, default: static dot).
- Accessibility note: the custom cursor never replaces focus-visible
  rings or keyboard navigation; interactive targets still get native
  focus outlines.

**WebGL hero (three.js via React Three Fiber):**

- One scene only, in the hero: an organic blob mesh (icosphere with a
  custom vertex-noise `ShaderMaterial`, fragment gradient blending
  terracotta → sage → gold over transparent), slow idle drift driven by
  elapsed time, gentle camera/mesh parallax toward the pointer.
  Palette and softness must match the drafts' organic shapes — if the
  shader can't get there quickly, the phase falls back to the SVG/CSS
  decorations alone (the design already works without WebGL).
- **Deps:** `three` + `@react-three/fiber` (+ `@types/three` dev).
  R3F v9 supports React 19 (this repo is on React 19.3) and three
  `>=0.156`. No `@react-three/drei` initially — a hand-written shader
  material needs nothing from drei, keeping the bundle lean.
- **Loading:** the canvas lives in a Client Component wrapper
  (`src/components/hero-webgl.tsx`) that `next/dynamic`-imports the
  scene with `ssr: false` (only allowed from a Client Component), so
  three.js lands in a lazy async chunk, never the initial HTML/JS.
  The static SVG decoration renders underneath as the instant fallback
  (no layout shift: fixed-height hero region).
- **Performance budget:** `dpr={[1, 1.75]}`, antialias on, no
  post-processing; pause rendering when the hero is off-screen
  (`IntersectionObserver`) or the tab is hidden (`frameloop` gating /
  clock check in `useFrame`); dispose geometry/material on unmount.
- **Failure modes:** WebGL unavailable, context creation throws, or
  reduced-motion → skip the canvas entirely, decorations remain.
  Mobile: canvas still allowed only if `pointer: fine` OR strong GPU
  heuristic passes — default to decorations-only on small screens
  (decide by testing on a real device/emulation in phase 6).

### 1.5 shadcn/ui — a layer on Tailwind v4, not a replacement

shadcn/ui is **not** an alternative to Tailwind: its components are
styled *with* Tailwind utilities, and the current shadcn manual setup
is explicitly Tailwind v4-native (`@import "tailwindcss"` +
`@import "shadcn/tailwind.css"` + `@theme inline` CSS-variable mapping).
So the decision is: **keep Tailwind v4 (already installed), add the
shadcn/ui layer on top** — mirroring your `qr-canvas`/`short-links`
setup, updated to the v4 pattern. Downgrading to Tailwind v3 to match
those older repos is unnecessary churn.

Setup (phase 1, per the current shadcn manual installation):

- Dependencies: `shadcn`, `cn`, `class-variance-authority`,
  `lucide-react`, `tw-animate-css` (plus `motion`, `three`,
  `@react-three/fiber` from §1.4; `@types/three` as devDependency).
- `components.json` at repo root (`rsc: true` — this is an RSC app,
  unlike the older repos' `rsc: false`; `iconLibrary: "lucide"`,
  aliases matching our `@/` paths, css pointing at
  `src/app/globals.css`, `cssVariables: true`, no Tailwind config file
  in v4).
- `src/app/globals.css` gains the shadcn structure: tailwind import,
  `tw-animate-css`, `shadcn/tailwind.css`, `@custom-variant dark`,
  `@theme inline` mapping semantic vars (`--color-background:
  var(--background)` …) to the design tokens below, and a `:root`
  block defining them.
- `src/lib/utils.ts` re-exports `cn` (single import point for our code).
- Initial components (via `npx shadcn@latest add …`, then restyled to
  tokens): `button` (nav CTA, hero CTAs, form submits), `input` +
  `label` (contact/newsletter/search), `textarea`, `card` (base for
  work/article cards — customised heavily for the draft look), `badge`
  (tags/meta), `separator` (section dividers), `skeleton` (reserved
  for data-section loading states). Mobile nav: use `sheet` only if
  the custom header menu needs Radix-grade focus handling.
- Icon library is Lucide everywhere: shadcn components, our UI, and the
  design's icon set all come from `lucide-react` (single dependency,
  supersedes the Iconify runtime the drafts used).

Token mapping (design → shadcn CSS variables):

| shadcn var | Value | Notes |
|---|---|---|
| `--background` | `#F5EFE5` (cream) | Page ground |
| `--foreground` | `#28342D` (ink) | Body text |
| `--card` / `--popover` | `#FBF8F1` (paper) | Cards, menus |
| `--primary` | `#A84F3B` (clay) | Text-bearing buttons — darker terracotta for contrast; `#C96F52` alone fails small-text contrast with white text |
| `--primary-foreground` | `#FBF8F1` | |
| `--secondary` | sage-tinted cream | Badges, soft fills |
| `--muted-foreground` | darkened sage-grey (start `#5F6B62`) | `#768076` on cream is borderline for small text — verify in phase 6, darken until ≥4.5:1 |
| `--accent` | gold-tinted `#C39A4A` at low alpha | Highlights, hover fills |
| `--border` / `--input` | ink at ~10–15% alpha | Hairlines, field borders |
| `--ring` | clay or gold | Focus visible (must stay visible on cream) |
| `--radius` | `1.25rem` | Larger than shadcn default to match draft softness; cards may override to `2rem` per-component |
| fonts | `--font-display/body/script/mono` in `@theme` | §1.2 families |

---

## 2. Content integrity — read before building anything

The drafts were generated with **placeholder content**. The following
must **not** ship as-is; each maps to real data we already have:

| Draft invention | Why it's a problem | Replace with |
|---|---|---|
| Work cards “Lumen / Morrow / Field Notes / The Soft Machine” (2024/2023/2022, “View case study”) | Fictional products/clients | Real Firestore `projects` (8 docs). Card layout stays; category ← first tag/`tags`, year ← `dateAdded`, link ← `/projects/[id]`, image ← `imageUrl` (GitHub-raw host already allowlisted in `next.config.ts`) |
| Home “A winding path” timeline (Kinfolk, Fieldwork Studio, “Early Days” + dates) | Invented employment history | **Decision needed:** cut the section, or user supplies real experience entries. Best long-term: new Firestore `experience` collection `{role, company, period, summary}` + `getExperience()` in the data layer. Do not hardcode the draft's companies |
| Blog titles (“Designing interfaces that think out loud”, “A tiny guide to joyful WebGL”…) + “Start here” featured essay | Fictional posts | Real Prismic `article` docs via existing `getArticles()` (6 live articles). Featured = newest article. Type labels (Essay/Field note/Process) ← article category/tags, or drop |
| Resume stats “08+ years · 42 shipped · 14 collaborations” | Invented numbers | Compute or confirm: projects count, articles count, achievements count from Firestore/Prismic; years — user to confirm. Dropping a stat is better than inventing it |
| Resume roles (“Senior Product Designer · Kinfolk” etc.) | Same invented history | Same decision as timeline above; until decided, resume page uses AboutCard + Skills + Achievements (all real) |
| Generic praise/value copy (“Tech with tenderness”, values Curiosity/Empathy/Experimentation/Care) | Brand voice, not facts | Keepable — values sections are positioning, not claims. User to approve final wording |

Rule for implementation: **design/layout from the drafts, data from
Firestore/Prismic, copy from the user.** Static copy that isn't
data-backed goes in one place (`src/lib/content.ts`) so it's easy to
edit in one file.

---

## 3. Page-by-page mapping (draft → route → data → components)

### Global shell — `src/app/layout.tsx`

- Nav (from all drafts, unified): logo `s.` + “Sai Nikhil” → `/`;
  **Work** → `/#work`, **About** → `/about`, **Notes** → `/blog`,
  **Resume** → `/resume`, CTA **Let’s connect** → `/#contact`.
  ⚠️ Anchors must be absolute (`/#work`, `/#contact`) — bare `#contact`
  already broke on subpages once; use the learned pattern everywhere.
  Active-route styling via `usePathname` requires a Client Component
  header (`src/components/site-header.tsx`, incl. mobile menu).
- Archive link: designs have no Archive nav item. Keep the Angular
  archive discoverable in the **footer** as a quiet “Angular archive”
  text link (preserves the browse-back path without cluttering nav).
- Footer (from drafts): email `hello@iamsainikhil.com`, socials
  (GitHub/LinkedIn/Twitter `iamsainikhil`), logo + name, small nav.
  → `src/components/site-footer.tsx`; socials/email in `src/lib/site.ts`.
- `<PrismicPreview>` stays in layout.
- Fontshare stylesheet `<link>` added to `<head>`; metadata description
  dropping “v1” already done.

### `/` — Connected home (`src/app/page.tsx`, draft v3)

| Draft section | Ours | Data |
|---|---|---|
| Hero “I build intelligent, expressive digital systems.” + subcopy + CTAs “Explore my work” / “A little about me”, organic shapes | Restyle hero; CTAs → `/#work`, `/about` | Subcopy ← `getAbout().caption` (Firestore HTML, first-party) with static fallback in `content.ts`; name/job line ← `getAboutCards()[0]` |
| “Things I’ve helped grow.” selected work (4 cards) | `WorkCard` grid | `getProjects()` — first 4, card shows category/year-derived meta, title, `shortInfo`, tags, image, “View case study” → `/projects/[id]` |
| “Tech with tenderness.” values (Curiosity, Empathy, Experimentation, Care) | Static section from `content.ts`, lucide icons | — |
| “Thoughts in progress.” notes (3 cards) | Restyle existing latest-articles block into draft's card style | `getArticles(3)` |
| “A winding path.” journey | **Blocked on §2 decision** (omit in phase 2 if undecided) | future `experience` collection |
| “Let’s make something grow.” contact CTA + form | Restyle existing `#contact` section + `ContactForm` | Firestore `contact` write (unchanged) |

Current home sections being replaced/reworked: dark hero + not-configured
notice (keep the env-missing notice logic, restyle it), Skills pill list
(moves conceptually to About; home may keep a compact version), Achievements
cards (restyle into the new card language or move to Resume — decide in phase 2).

### `/about` — new route (`src/app/about/page.tsx`, draft v1)

Sections: hero “Who is Sai? Engineer. Designer.” → intro paragraphs
(about doc text) → “What I know well.” (**→ `getSkills()`**: Frontend ←
`frontEnd`, Backend ← `backEnd`, Creative ← `webDesign`/`uiDesign`,
Tools & practice ← `specialities`, with icon tiles) → “My working
garden.” + values (“More than output.”: Direction/Empathy/Experimentation/Care
← `content.ts`) → CTA “Curious about the details?” → `/resume` + contact.
Also surface `AboutCard` (name/company/city/education) and Achievements
here or on Resume (pick one home; don't duplicate).

### `/blog` — Notes (`src/app/blog/page.tsx`, draft v1)

- “Ideas in motion.” intro + **featured** newest article (“Start here.”)
  → `getArticles(1)` large card; remainder in grid (“Thoughts in progress.”).
- **Search box** (draft has one; ours has none): phase-4 client filter —
  `src/components/blog-search.tsx` filters already-fetched articles by
  title/excerpt/tags client-side (no new API).
- **Newsletter** (“New notes, occasionally.” email input): phase-4
  `src/components/newsletter-form.tsx` writing to the existing Firestore
  **`subscribers`** collection (the Angular app already used it:
  `{email, productSubscribed, dateSubscribed}`; skip the old ipinfo
  enrichment, same as contact form).
- Article detail (`/blog/[uid]`) has **no draft** — restyle only:
  cream/paper ground, ink text, restyled `ArticleBody` prose (headings,
  preformatted code, alerts, images, embeds) keeping the current
  slice-renderer logic. Category/tag pages: restyle via shared `ArticleCard`.

### `/resume` — new route (`src/app/resume/page.tsx`, draft v1)

- Hero + stats row (see §2 — computed/confirmed numbers only).
- Experience timeline — **blocked on §2 decision**; placeholder = Achievements list.
- “Tools are seeds.” → `getSkills()` categories/specialities.
- “Where the roots began.” → education from `AboutCard.education/university`
  + `About.education`; location `AboutCard.city/state` (“India / everywhere” in draft).
- Download CV buttons → Drive link via new env `NEXT_PUBLIC_RESUME_URL`
  (the old Angular resume page embedded a Drive URL; do not hardcode the
  old file ID — user supplies/rotates it via env). If unset, buttons
  mailto instead of linking nowhere.

### `/projects`, `/projects/[id]` — no draft; restyle only

Reuse `WorkCard` on the list page (same component as home). Detail page:
paper/cream surfaces, ink text, terracotta CTAs; keep story/likes/comments
logic and the GitHub-raw `next/image` (already allowlisted) untouched
functionally.

---

## 4. Implementation phases

### Phase 0 — Decisions (user, before code)
- [ ] Timeline/experience source (§2): cut vs Firestore `experience` collection vs supplied static list
- [ ] Resume stats + `NEXT_PUBLIC_RESUME_URL` (Drive link)
- [ ] Work-card meta: derive category/year from tags/dateAdded (proposed) — any Firestore fields to add?
- [ ] Approve values/hero copy direction; confirm email + socials handle list

### Phase 1 — Design-system foundation (Tailwind v4 + shadcn/ui)
- [ ] **Dependencies:** `shadcn`, `cn`, `class-variance-authority`, `lucide-react`, `tw-animate-css`, `motion`, `three`, `@react-three/fiber` (+ `@types/three` dev) — see §1.4/§1.5 for why this exact set
- [ ] `components.json` (repo root, `rsc: true`, lucide icon library, css → `src/app/globals.css`) + `src/lib/utils.ts` (`cn` re-export)
- [ ] `src/app/globals.css`: shadcn v4 structure (tailwind + `tw-animate-css` + `shadcn/tailwind.css` imports, `@theme inline` semantic mappings, `:root` design tokens from §1.5), font families, cream/ink base, focus-visible states, `prefers-reduced-motion` guard, article-prose styles for `ArticleBody`
- [ ] Add initial shadcn components via CLI, then restyle to tokens: `button`, `input`, `label`, `textarea`, `card`, `badge`, `separator`, `skeleton` → `src/components/ui/*`
- [ ] `src/app/layout.tsx`: Fontshare `<link>`, `<MotionConfig reducedMotion="user">`, new header/footer, selection colour (custom-cursor mount lands with the component in Phase 2)
- [ ] New: `src/lib/site.ts` (email, socials, archive URL, nav), `src/lib/content.ts` (static copy/values)
- [ ] New: `src/components/site-header.tsx` (client: active route + mobile menu), `site-footer.tsx`, `decorations.tsx` (organic SVG shapes ported from reference HTML)
- [ ] Restyle primitives on shadcn components: `article-card.tsx`, `contact-form.tsx` (drop all `neutral-*` dark classes)
- [ ] Verify: build passes with no env; a shadcn `Button`/`Input` renders with design tokens; grep shows no leftover dark-theme classes in touched files

### Phase 2 — Home revamp (`src/app/page.tsx`) + motion/WebGL/cursor
- [ ] Hero, selected-work (`WorkCard` ×4 real projects), values, notes preview (×3 real articles), contact CTA/form — per §3 table
- [ ] `src/components/custom-cursor.tsx` (§1.4 state machine; `data-cursor` labels on work/article cards)
- [ ] `src/components/hero-webgl.tsx` (§1.4: lazy R3F blob, `next/dynamic` client wrapper, SVG fallback beneath, off-screen/hidden pause, DPR cap)
- [ ] `src/components/motion-reveal.tsx` + hero entrance stagger; hover micro-interactions stay CSS
- [ ] Timeline section only if Phase 0 decided; otherwise omit cleanly
- [ ] New: `src/components/work-card.tsx` (shared with `/projects`, built on shadcn `card`/`badge`)
- [ ] Verify: build with real env shows real project/article titles; no fictional names anywhere (`grep -ri "lumen\|morrow\|kinfolk\|fieldwork"` over `src/` = clean); three.js only in the lazy hero chunk (check build output), cursor states work on desktop and are absent on touch emulation

### Phase 3 — New `/about` and `/resume` pages
- [ ] `src/app/about/page.tsx` from `getAbout/getAboutCards/getSkills` (+ achievements placement decided in phase 0/2)
- [ ] `src/app/resume/page.tsx` from skills/about/achievements + `NEXT_PUBLIC_RESUME_URL`; add var to `.env.example`
- [ ] If experience collection chosen: `getExperience()` in `src/lib/data/firestore.ts` (+ type in `src/lib/firebase/types.ts`, README data table)
- [ ] Nav links live; verify both routes 200 with and without env (graceful empties)

### Phase 4 — Blog revamp
- [ ] `/blog`: featured + grid restyle, `blog-search.tsx` client filter (shadcn `input`), `newsletter-form.tsx` (shadcn `input`/`button`) → `subscribers`
- [ ] `/blog/[uid]`, category, tag: theme + `ArticleBody` prose restyle (logic unchanged)
- [ ] Verify: search filters real titles; newsletter writes a test doc (delete after); article slices render (code/alert/image/embed samples from live articles)

### Phase 5 — Projects pages restyle
- [ ] List uses `WorkCard`; detail restyle (story HTML colour inheritance, likes/comments surfaces)
- [ ] Verify: `/projects/short-links` image optimizer still 200 (regression check for the raw-host fix)

### Phase 6 — Polish & QA
- [ ] Responsive pass at 390 / 768 / 1440 widths vs reference HTML renders (open `docs/superdesign/reference/*.html` side-by-side with the app)
- [ ] Accessibility: contrast check (`muted` on `cream` for body text — bump if below 4.5:1 for small text; gold only for large/decorative; `--primary` clay vs terracotta for button text), focus states, alt text from Prismic fields
- [ ] Motion QA: reduced-motion (cursor static/off, reveals instant, WebGL canvas skipped, CSS animations off), touch devices (native cursor, no WebGL cost), WebGL context-loss/unavailable fallback, hero canvas pauses off-screen/hidden, no layout shift while the lazy chunk loads
- [ ] Metadata/OG per page (titles from draft page titles), `revalidate` retained
- [ ] Full verification matrix: build ± env, runtime spot-checks on every route, gateway routes (`/qr-canvas` rewrite, `/weather-react` redirect) still intact, zero placeholder content (`lumen|morrow|kinfolk|soft machine|42 things` grep clean)
- [ ] Optional: route-transition `template.tsx`, self-hosted fonts, `experience` collection backfill, `@react-three/drei` helpers if the hero scene needs them

---

## 5. Files touched summary

**New:** `src/app/about/page.tsx`, `src/app/resume/page.tsx`,
`src/components/site-header.tsx`, `site-footer.tsx`, `work-card.tsx`,
`decorations.tsx`, `blog-search.tsx`, `newsletter-form.tsx`,
`custom-cursor.tsx`, `hero-webgl.tsx`, `motion-reveal.tsx`,
`src/components/ui/*` (shadcn), `components.json`, `src/lib/utils.ts`,
`src/lib/site.ts`, `src/lib/content.ts`, `docs/superdesign/reference/*.html` (done),
`.superdesign/resume.json` (done)

**Modified:** `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`,
`src/app/blog/page.tsx`, `src/app/blog/[uid]/page.tsx`,
`src/app/blog/category/[uid]/page.tsx`, `src/app/blog/tag/[uid]/page.tsx`,
`src/app/projects/page.tsx`, `src/app/projects/[id]/page.tsx`,
`src/components/article-card.tsx`, `article-body.tsx`, `contact-form.tsx`,
`src/lib/data/firestore.ts` + `src/lib/firebase/types.ts` (only if `experience` collection),
`.env.example` (`NEXT_PUBLIC_RESUME_URL`), `package.json` (shadcn/Motion/three deps), `README.md` (data table if needed)

**Untouched:** Prismic client/queries logic, Firebase client config,
gateway rewrites/redirects in `next.config.ts`, preview route handlers,
the archived Angular repo.
