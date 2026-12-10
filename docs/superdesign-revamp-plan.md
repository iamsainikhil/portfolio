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

> **Status:** plan only. No UI code has been changed yet. Implement in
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
- No JS animation libraries in the drafts (no observers/counters).
  Motion = CSS transitions + hover lifts/arrow slides. Keep it that
  way initially; add a small `IntersectionObserver` reveal hook only
  if the design clearly needs scroll-in (phase 6, optional), always
  respecting `prefers-reduced-motion`.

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

### Phase 1 — Design-system foundation
- [ ] `src/app/globals.css`: Tailwind v4 `@theme` tokens (colors/fonts above), base styles (cream ground, ink text), focus-visible states, `prefers-reduced-motion` guard, article-prose styles for `ArticleBody`
- [ ] `src/app/layout.tsx`: Fontshare `<link>`, new header/footer components, selection colour
- [ ] **Add dependency:** `lucide-react`
- [ ] New: `src/lib/site.ts` (email, socials, archive URL, nav), `src/lib/content.ts` (static copy/values)
- [ ] New: `src/components/site-header.tsx` (client: active route + mobile menu), `site-footer.tsx`, `decorations.tsx` (organic SVG shapes ported from reference HTML)
- [ ] Restyle primitives: `article-card.tsx`, `contact-form.tsx` (drop all `neutral-*` dark classes)
- [ ] Verify: build passes with no env; grep shows no leftover dark-theme classes in touched files

### Phase 2 — Home revamp (`src/app/page.tsx`)
- [ ] Hero, selected-work (`WorkCard` ×4 real projects), values, notes preview (×3 real articles), contact CTA/form — per §3 table
- [ ] Timeline section only if Phase 0 decided; otherwise omit cleanly
- [ ] New: `src/components/work-card.tsx` (shared with `/projects`)
- [ ] Verify: build with real env shows real project/article titles; no fictional names anywhere (`grep -ri "lumen\|morrow\|kinfolk\|fieldwork"` over `src/` = clean)

### Phase 3 — New `/about` and `/resume` pages
- [ ] `src/app/about/page.tsx` from `getAbout/getAboutCards/getSkills` (+ achievements placement decided in phase 0/2)
- [ ] `src/app/resume/page.tsx` from skills/about/achievements + `NEXT_PUBLIC_RESUME_URL`; add var to `.env.example`
- [ ] If experience collection chosen: `getExperience()` in `src/lib/data/firestore.ts` (+ type in `src/lib/firebase/types.ts`, README data table)
- [ ] Nav links live; verify both routes 200 with and without env (graceful empties)

### Phase 4 — Blog revamp
- [ ] `/blog`: featured + grid restyle, `blog-search.tsx` client filter, `newsletter-form.tsx` → `subscribers`
- [ ] `/blog/[uid]`, category, tag: theme + `ArticleBody` prose restyle (logic unchanged)
- [ ] Verify: search filters real titles; newsletter writes a test doc (delete after); article slices render (code/alert/image/embed samples from live articles)

### Phase 5 — Projects pages restyle
- [ ] List uses `WorkCard`; detail restyle (story HTML colour inheritance, likes/comments surfaces)
- [ ] Verify: `/projects/short-links` image optimizer still 200 (regression check for the raw-host fix)

### Phase 6 — Polish & QA
- [ ] Responsive pass at 390 / 768 / 1440 widths vs reference HTML renders (open `docs/superdesign/reference/*.html` side-by-side with the app)
- [ ] Accessibility: contrast check (`muted` on `cream` for body text — bump if below 4.5:1 for small text; gold only for large/decorative), focus states, alt text from Prismic fields, reduced-motion
- [ ] Metadata/OG per page (titles from draft page titles), `revalidate` retained
- [ ] Full verification matrix: build ± env, runtime spot-checks on every route, gateway routes (`/qr-canvas` rewrite, `/weather-react` redirect) still intact, zero placeholder content (`lumen|morrow|kinfolk|soft machine|42 things` grep clean)
- [ ] Optional: scroll-reveal hook, self-hosted fonts, `experience` collection backfill

---

## 5. Files touched summary

**New:** `src/app/about/page.tsx`, `src/app/resume/page.tsx`,
`src/components/site-header.tsx`, `site-footer.tsx`, `work-card.tsx`,
`decorations.tsx`, `blog-search.tsx`, `newsletter-form.tsx`,
`src/lib/site.ts`, `src/lib/content.ts`, `docs/superdesign/reference/*.html` (done),
`.superdesign/resume.json` (done)

**Modified:** `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`,
`src/app/blog/page.tsx`, `src/app/blog/[uid]/page.tsx`,
`src/app/blog/category/[uid]/page.tsx`, `src/app/blog/tag/[uid]/page.tsx`,
`src/app/projects/page.tsx`, `src/app/projects/[id]/page.tsx`,
`src/components/article-card.tsx`, `article-body.tsx`, `contact-form.tsx`,
`src/lib/data/firestore.ts` + `src/lib/firebase/types.ts` (only if `experience` collection),
`.env.example` (`NEXT_PUBLIC_RESUME_URL`), `package.json` (`lucide-react`), `README.md` (data table if needed)

**Untouched:** Prismic client/queries logic, Firebase client config,
gateway rewrites/redirects in `next.config.ts`, preview route handlers,
the archived Angular repo.
