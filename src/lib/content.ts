// Static copy from Sai's resume; data-backed content (projects, articles,
// about-card) comes from Firestore/Prismic. See docs/superdesign-revamp-plan.md.

export const HERO = {
  titleTop: "I craft scalable,",
  titleAccent: "resilient",
  titleScript: "web applications.",
  subcopy:
    "Software engineer by trade, tinkerer by nature. I build fast, thoughtful web products, run experiments that move metrics, and automate repetitive work with AI.",
};

/** Projects page hero copy, wired into projects/page.tsx. */
export const PROJECTS_HERO = {
  eyebrow: "Projects",
  titleTop: "Things I’ve",
  titleAccent: "shipped.",
  subcopy:
    "A collection of web apps, open-source starter kits, and weekend tools built from scratch. Inspect the architecture notes, explore the source code, or launch the live apps.",
};

/** Blog (Notes page) hero + archive header copy, wired into blog/. */
export const BLOG_HERO = {
  eyebrow: "Notes",
  titleTop: "Ideas in",
  titleAccent: "motion.",
  subcopy:
    "Notes on frontend architecture, product experimentation, and developer tooling, plus walkthroughs on building, automating, and debugging software.",
  archiveEyebrow: "Writing",
  archiveTitleTop: "Notes &",
  archiveTitleAccent: "build guides.",
  archiveCaption:
    "Practical guides, architecture patterns, and build logs written to save you hours of trial and error.",
};

// Card descriptions by project id, overriding Firestore shortInfo on
// cards only (detail pages keep the full intro).
export const PROJECT_CARD_BLURBS: Record<string, string> = {
  "short-links":
    "Full-stack URL shortener with custom slug routing, instant QR generation, and privacy-first click analytics backed by edge caching.",
  "qr-canvas":
    "Browser-native QR studio for designing high-contrast, brand-aligned QR codes with custom module geometry, center logos, and lossless SVG/PNG export.",
  looptube:
    "Distraction-free YouTube progressive web app for searching videos, clipping exact timestamps, and queuing custom playlists without clutter.",
  "nextjs-prismic-blog-starter":
    "Production-ready editorial starter powered by Next.js static generation, Prismic Slice Machine content modeling, and automated webhook previews.",
  "gatsby-prismic-blog-starter":
    "Static blog template pairing Gatsby’s GraphQL data layer with Prismic CMS slices, syntax-highlighted code blocks, and one-line theme customization.",
  "weather-react":
    "Responsive weather dashboard delivering real-time forecasts, interactive radar maps, and hourly telemetry via the OpenWeather API.",
  "virtual-keyboard":
    "Interactive on-screen keyboard supporting physical keystroke syncing, multi-layout switching, and real-time input state feedback.",
  "reaction-tester":
    "Millisecond-precision reflex game measuring visual response latency across randomized intervals with live streak and best-time tracking.",
};


/** Resume hero copy: headline parts + subcopy, wired into resume/page.tsx. */
export const RESUME_HERO = {
  eyebrow: "Resume",
  titleTop: "A living",
  titleAccent: "record",
  titleBottom: "of the work.",
  subcopy:
    "9+ years building scalable web applications, leading frontend architecture, running conversion experiments, and shipping AI-driven developer workflows across Squarespace, QOMPLX, and early-stage startups.",
};

/** About hero copy: headline parts + subcopy, wired into about/page.tsx. */
export const ABOUT_HERO = {
  eyebrow: "About",
  titleTop: "Built for",
  titleAccent: "impact,",
  titleBottom: "wired to tinker.",
  subcopy:
    "Full-stack engineer focused on frontend architecture, product experimentation, and AI-driven SDLC workflows. Nine years in, the work still comes down to a clear loop: define intent, design thoughtfully, measure honestly, ship, and refine.",
};

export const ABOUT_INTRO =
  "At Squarespace, I lead core dashboard architecture and growth experimentation. Before that, building frontend systems at QOMPLX and shipping from scratch at a two-person startup, Pepulab, taught me how to move fast with limited resources and measure what matters.";

export const ABOUT_INTRO_2 =
  "My work pairs technical direction (RFCs, ADRs, and legacy migrations) with product experiments that lift conversion and spec-driven AI workflows where intent and problem statements guide execution all the way to shipped code and faster PR turnarounds. Mentoring junior engineers and interviewing candidates are central to how I raise the bar around me.";

export const ABOUT_INTRO_3 =
  "The best engineering, to me, is durable and measurably useful: architecture that scales cleanly, experiments that settle debates with data, and products people trust every day.";

// Working stack as nested stack.json cards (Resume skills section).
interface StackGroupSection {
  label: string;
  items: string[];
}

interface StackGroup {
  title: string;
  sections: StackGroupSection[];
}

export const STACK_GROUPS: StackGroup[] = [
  {
    title: "Frontend",
    sections: [
      { label: "Languages", items: ["JavaScript", "TypeScript"] },
      {
        label: "Frameworks & Libraries",
        items: ["React", "Next.js", "Vue.js", "Redux", "Angular", "Webpack", "HTML", "CSS", "SCSS"],
      },
    ],
  },
  {
    title: "Backend & Architecture",
    sections: [
      { label: "Languages", items: ["Python", "PHP", "SQL"] },
      { label: "Runtime & Frameworks", items: ["Node.js", "Laravel"] },
      { label: "Architecture", items: ["GraphQL", "REST APIs", "Microservices"] },
    ],
  },
  {
    title: "Data, Cloud & DevOps",
    sections: [
      { label: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Firebase"] },
      { label: "Cloud", items: ["Google Cloud Platform", "AWS"] },
      { label: "DevOps", items: ["Docker", "Terraform", "CI/CD", "Jenkins", "GitHub", "Vercel"] },
    ],
  },
  {
    title: "Quality, Experimentation & AI",
    sections: [
      {
        label: "Observability",
        items: ["Datadog", "New Relic", "Sentry", "Statsig", "Amplitude", "Google Analytics", "A/B Testing"],
      },
      {
        label: "Testing & Performance",
        items: ["Cypress", "Jest", "React Testing Library", "Playwright", "Lighthouse", "Core Web Vitals"],
      },
      {
        label: "AI & Developer Tooling",
        items: ["Agentic coding workflows", "Multi-agent orchestration", "Developer tooling", "Claude/LLM Agents"],
      },
    ],
  },
];



export interface ExperienceEntry {
  period: string;
  company: string;
  role: string;
  /** Resume bullets, rendered as a list on /resume. */
  bullets: string[];
}

/** Work history from the resume, newest first. Home shows a compact
 * teaser (period, role, company); Resume shows the full bullets. */
export const EXPERIENCE: ExperienceEntry[] = [
  {
    period: "Aug 2023 to Present",
    company: "Squarespace",
    role: "Senior Software Engineer",
    bullets: [
      "Led architectural overhauls of core dashboard UI and high-traffic pages (+12% trial-to-subscription conversions)",
      "Authored the RFCs and ADR modernizing legacy Client Emails on React (−59% component complexity, +30% API performance)",
      "Shipped an AI developer-tooling kit (63 custom commands, 26 agent skills, 5 MCP integrations) adopted by 14 engineers across 3 teams, cutting median PR turnaround by ~40%",
      "Mentored 4 junior engineers; 10+ technical interviews",
    ],
  },
  {
    period: "Nov 2021 to Aug 2023",
    company: "Squarespace",
    role: "Software Engineer",
    bullets: [
      "Built and launched A/B and multivariate experiments across 11 product areas (+8% scheduling funnel conversion)",
      "Consolidated 23 legacy flags into 14 Statsig experiments (−20% technical debt)",
      "Spearheaded the Acuity client scheduling page revamp across 3 teams, modular customization now used by 45% of customers",
    ],
  },
  {
    period: "Sep 2021 to Nov 2021",
    company: "QOMPLX",
    role: "Senior Front-End Engineer",
    bullets: [
      "Migrated 6 Keycloak IAM authentication templates (login, signup, password reset, OAuth, 2FA, email/password update) from FTL to Vue",
      "Enabled code splitting and reusable components, improving web performance by 35%",
    ],
  },
  {
    period: "Jan 2019 to Sep 2021",
    company: "QOMPLX",
    role: "Front-End Engineer",
    bullets: [
      "Optimized QOMPLX:OS interfaces and account management for enterprise users (+15% interaction speed and design consistency)",
      "Unified 40 UI components into a centralized Storybook platform, saving $700/month",
      "Created frontend interview questions and take-home exercises; evaluated 30 candidates",
      "Published a UI starter template that onboarded 8 new hires",
    ],
  },
  {
    period: "Sep 2017 to Sep 2018",
    company: "Pepulab LLC",
    role: "Front-End Engineer",
    bullets: [
      "One of two engineers building a job-posting platform: frontend, homepage, authentication pages, and an employer-facing PWA",
      "Cut bundle size by 65% and load times by 75% with lazy loading, caching, and minification",
      "Used RxJS to process data asynchronously in the employer PWA (+17% session performance)",
    ],
  },
];



interface AwardEntry {
  title: string;
  meta: string;
  copy: string;
  link?: { label: string; href: string };
}

/** Awards & honors from the resume. */
export const AWARDS: AwardEntry[] = [
  {
    title: "Spot Award",
    meta: "QOMPLX · May 2021",
    copy: "Built a risk score assessment tool as part of key CMMC product deliverables.",
  },
  {
    title: "Q4 2020 Employee Award",
    meta: "QOMPLX · December 2020",
    copy: "Adapted to 5 team environments and delivered frontend work for 4 products ahead of deadlines.",
  },
  {
    title: "Adopted by 14 engineers",
    meta: "Squarespace · AI tooling",
    copy: "63 custom commands, 26 agent skills, and 5 MCP integrations across 3 teams, median PR turnaround down by roughly 40%.",
  },
  {
    title: "Peer-Reviewed Publications",
    meta: "Research · Published",
    copy: "Co-authored an algorithm simulating spatial fold change of cell signaling in Discrete Mathematics, Algorithms and Applications (2022) and a systematic blockchain security review at the University of Cincinnati (2019).",
    link: {
      label: "View on Google Scholar",
      href: "https://scholar.google.com/citations?user=2XPiJxgAAAAJ",
    },
  },
];



// Simple Icons slugs for tech logos; unmapped names render a generic
// icon. Values starting with "/" are local /tech files.
export const TECH_LOGO_SLUGS: Record<string, string> = {
  JavaScript: "javascript",
  TypeScript: "typescript",
  React: "react",
  "Next.js": "nextdotjs",
  "Vue.js": "vuedotjs",
  Redux: "redux",
  Angular: "angular",
  Webpack: "webpack",
  HTML: "html5",
  CSS: "css",
  SCSS: "sass",
  "Node.js": "nodedotjs",
  Python: "python",
  PHP: "php",
  Laravel: "laravel",
  GraphQL: "graphql",
  PostgreSQL: "postgresql",
  MySQL: "mysql",
  MongoDB: "mongodb",
  Firebase: "firebase",
  Docker: "docker",
  Terraform: "terraform",
  "CI/CD": "githubactions",
  Jenkins: "jenkins",
  GitHub: "github",
  Vercel: "vercel",
  Datadog: "datadog",
  Amplitude: "/tech/amplitude.png",
  Lighthouse: "lighthouse",
  Statsig: "/tech/statsig.svg",
  Sentry: "sentry",
  Cypress: "cypress",
  Jest: "jest",
  Playwright: "/tech/playwright.svg",
  "React Testing Library": "testinglibrary",
  "Google Analytics": "googleanalytics",
  "New Relic": "newrelic",
  "Google Cloud Platform": "googlecloud",
  AWS: "/tech/amazonwebservices.svg",
  Gatsby: "gatsby",
  NPM: "npm",
  Prismic: "prismic",
  "Theme UI": "/tech/themeui.png",
  "YouTube API": "youtube",
  HTML5: "html5",
  CSS3: "css3",
  "Redux/State Machines": "redux",
  "GitHub Actions": "githubactions",
  n8n: "n8n",
  Ollama: "ollama",
  "Claude/LLM Agents": "claude",
};

/** Resolves a TECH_LOGO_SLUGS value to a usable src (CDN slug or local /tech file). */
export function simpleIconSrc(slug: string): string {
  return slug.startsWith("/")
    ? slug
    : `https://cdn.simpleicons.org/${slug}`;
}

const EXTRA_TECH_SLUGS: Record<string, string> = {
  SHADCN: "shadcnui",
  TAILWIND: "tailwindcss",
  TAILWINDCSS: "tailwindcss",
  NEXTJS: "nextdotjs",
  JS: "javascript",
  TS: "typescript",
  SUPABASE: "supabase",
  // Firestore project tags include this misspelling of HTML.
  HMTL: "html5",
};

const NORMALIZED_TECH_SLUGS: Record<string, string> = Object.fromEntries(
  Object.entries(TECH_LOGO_SLUGS).map(([name, slug]) => [
    name.toUpperCase().replace(/[^A-Z0-9]/g, ""),
    slug,
  ]),
);

/** Simple Icons slug for a free-form tech tag (Firestore tags vary in casing/spacing). */
export function techLogoSlug(tag: string): string | undefined {
  const key = tag.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
  return EXTRA_TECH_SLUGS[key] ?? NORMALIZED_TECH_SLUGS[key];
}

// Extra tags beyond Firestore, by project slug; they sort first so
// they survive the cards' 4-tag cap.
export const PROJECT_EXTRA_TAGS: Record<string, string[]> = {
  "gatsby-prismic-blog-starter": ["GraphQL"],
};

/** Effective card/filter tags for a project: extras first, deduped. */
export function projectCardTags(project: {
  id?: string;
  tags?: string[];
}): string[] {
  const extras = PROJECT_EXTRA_TAGS[project.id ?? ""] ?? [];
  return [...new Set([...extras, ...splitTags(project.tags)])];
}

/** Firestore tags sometimes pack several techs in one string ("SHADCN | TAILWIND CSS"). */
export function splitTags(tags?: string[] | null): string[] {
  if (!tags) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const tag of tags.flatMap((entry) => entry.split("|"))) {
    const trimmed = tag.trim();
    const key = trimmed.toUpperCase();
    if (trimmed && !seen.has(key)) {
      seen.add(key);
      result.push(trimmed);
    }
  }
  return result;
}
