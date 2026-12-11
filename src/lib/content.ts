import {
  Bot,
  Compass,
  FlaskConical,
  Gauge,
  HeartHandshake,
  Leaf,
  Network,
  Orbit,
  Sparkles,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

/**
 * Static copy and structured content sourced from Sai Nikhil's resume
 * (Senior Software Engineer, 8 years, Squarespace, QOMPLX, Pepulab).
 * Anything data-backed (projects, articles, about-card education/role)
 * is fetched from Firestore/Prismic instead, see
 * docs/superdesign-revamp-plan.md §2/§3.
 */

interface ExploringItem {
  label: string;
  /** Simple Icons slug for a brand logo (Home Assistant, Ollama). */
  slug?: string;
  /** Lucide icon for generic items (AI agents). */
  icon?: LucideIcon;
}

export const HERO = {
  titleTop: "I build intelligent,",
  titleAccent: "expressive",
  titleScript: "digital systems.",
  subcopy:
    "Software engineer by trade, tinkerer by nature. I build fast, thoughtful web products, run experiments to make them better, and automate the boring parts with AI along the way.",
  exploring: [
    { label: "Home Assistant & smart home", slug: "homeassistant" },
    { label: "AI agents & automation", icon: Bot },
    { label: "Local AI on my NAS", slug: "ollama" },
  ] as ExploringItem[],
};

interface ValueCard {
  title: string;
  copy: string;
  icon: LucideIcon;
}

/** Home values cards (Superdesign connected-home, rewritten). */
export const HOME_VALUES: ValueCard[] = [
  {
    title: "Curiosity",
    copy: "Legacy systems, new platforms, unfamiliar stacks. I start by asking how it actually works, then make it work better.",
    icon: Sparkles,
  },
  {
    title: "Empathy",
    copy: "Software succeeds when it fits the people who use, operate, and maintain it. I build for all three.",
    icon: HeartHandshake,
  },
  {
    title: "Experimentation",
    copy: "If it can be measured, it should be. Experiments at Squarespace turned roadmap guesses into decisions backed by data.",
    icon: Orbit,
  },
  {
    title: "Care",
    copy: "Performance budgets, accessibility, tests, and documentation. The unglamorous details that keep systems trustworthy.",
    icon: Leaf,
  },
];

/** About “More than output.” cards (Superdesign about). */
export const ABOUT_VALUES: ValueCard[] = [
  {
    title: "Direction",
    copy: "RFCs, ADRs, and clear migration plans that help teams move through ambiguous product and technical problems.",
    icon: Compass,
  },
  {
    title: "Empathy",
    copy: "I listen closely, communicate openly, and build software with the people who run it every day.",
    icon: HeartHandshake,
  },
  {
    title: "Experimentation",
    copy: "I prototype early and measure honestly, experiments across 11 product areas turned guesses into decisions.",
    icon: FlaskConical,
  },
  {
    title: "Care",
    copy: "I sweat the details that make software fast, resilient, and worth returning to, Core Web Vitals to code review.",
    icon: Leaf,
  },
];

export const ABOUT_INTRO =
  "At Squarespace I lead dashboard architecture and experimentation work. Before that, frontend systems at QOMPLX and a two-person startup called Pepulab taught me to ship with limited resources and measure everything.";

export const ABOUT_INTRO_2 =
  "I combine architecture leadership, RFCs, ADRs, and legacy migrations with experimentation that lifted trial-to-subscription conversions by 12% and scheduling funnel conversions by 8%. Mentoring junior engineers and interviewing candidates are part of how I give that back.";

export const ABOUT_INTRO_3 =
  "The best work, to me, is technically thoughtful and measurably useful, architecture that holds up, experiments that answer real questions, and products people trust every day.";

/** About “What I know well.” capability cards (resume-backed, no invented percentages). */
interface Capability {
  title: string;
  copy: string;
  icon: LucideIcon;
}

export const CAPABILITIES: Capability[] = [
  {
    title: "Planning big systems",
    copy: "Planning the hard parts before building: migrations, redesigns, and systems that stay simple as they grow.",
    icon: Network,
  },
  {
    title: "Testing ideas with real users",
    copy: "Running experiments and letting the results decide what ships, instead of guessing.",
    icon: TrendingUp,
  },
  {
    title: "AI that saves real time",
    copy: "Custom AI tools and shortcuts engineers use daily to review code and ship faster.",
    icon: Bot,
  },
  {
    title: "Fast, reliable products",
    copy: "Pages that load quickly and keep working, tested the way people actually use them.",
    icon: Gauge,
  },
];

/** Full skills taxonomy from the resume (used on the resume page). */
interface SkillGroup {
  label: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: "Programming Languages",
    items: ["JavaScript", "TypeScript", "Python", "SQL"],
  },
  {
    label: "Front-End Frameworks & Libraries",
    items: ["React", "Next.js", "Vue.js", "Redux", "Angular", "Webpack", "HTML", "CSS", "SCSS"],
  },
  {
    label: "Back-End & Architecture",
    items: ["Node.js", "PHP", "Laravel", "GraphQL", "REST APIs", "Microservices"],
  },
  {
    label: "Databases & Data Management",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Firebase"],
  },
  {
    label: "DevOps, Cloud & Infrastructure",
    items: ["AWS", "Google Cloud Platform", "Docker", "Terraform", "CI/CD", "Jenkins", "GitHub", "Vercel"],
  },
  {
    label: "Observability & Experimentation",
    items: ["Datadog", "New Relic", "Sentry", "Statsig", "Amplitude", "Google Analytics", "A/B Testing"],
  },
  {
    label: "Testing & Performance",
    items: ["Cypress", "Jest", "React Testing Library", "Playwright", "Lighthouse", "Core Web Vitals"],
  },
  {
    label: "AI & Developer Tooling",
    items: ["Agentic coding workflows", "Multi-agent orchestration", "Developer tooling"],
  },
];

/**
 * Stack panels for the About page, rendered as nested stack.json
 * objects. Subsections mirror the resume skill groups (SKILL_GROUPS)
 * so every resume skill appears exactly once, nested by kind.
 */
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
        items: ["Agentic coding workflows", "Multi-agent orchestration", "Developer tooling"],
      },
    ],
  },
];

export interface ExperienceEntry {
  period: string;
  company: string;
  role: string;
  summary: string;
  /** One or two human sentences about the role (Home timeline). */
  story?: string;
  tags: string[];
}

/** Work history from the resume, newest first. Home and Resume both show all five. */
export const EXPERIENCE: ExperienceEntry[] = [
  {
    period: "Aug 2023 to Present",
    company: "Squarespace",
    role: "Senior Software Engineer",
    summary:
      "Leading architectural overhauls of core dashboard UI and high-traffic pages (+12% trial-to-subscription conversions). Authored the RFCs and ADR modernizing legacy Client Emails on React (−59% component complexity, +30% API performance), and shipped an AI developer-tooling kit, 63 custom commands, 26 agent skills, 5 MCP integrations, adopted by 14 engineers across 3 teams, cutting median PR turnaround by ~40%. Mentoring 4 junior engineers; 10+ technical interviews.",
      story: "I lead dashboard architecture work and the Client Emails modernization, and I built the AI tooling kit my teams now use every day. Mentoring engineers and writing RFCs turned out to be my favorite part of the job.",
    tags: ["React", "RFCs & ADRs", "AI Tooling", "Experimentation"],
  },
  {
    period: "Nov 2021 to Aug 2023",
    company: "Squarespace",
    role: "Software Engineer",
    summary:
      "Built and launched A/B and multivariate experiments across 11 product areas (+8% scheduling funnel conversion). Consolidated 23 legacy flags into 14 Statsig experiments (−20% technical debt), and spearheaded the Acuity client scheduling page revamp across 3 teams, modular customization now used by 45% of customers.",
      story: "This is where I learned to let data make the call. Running experiments across eleven product areas taught me that a well-run test is worth a hundred opinions.",
    tags: ["Statsig", "A/B Testing", "Experimentation"],
  },
  {
    period: "Sep 2021 to Nov 2021",
    company: "QOMPLX",
    role: "Senior Front-End Engineer",
    summary:
      "Migrated 6 Keycloak IAM authentication templates (login, signup, password reset, OAuth, 2FA, email/password update) from FTL to Vue, enabling code splitting and reusable components while improving web performance by 35%.",
      story: "A short, intense chapter. I rebuilt our authentication screens in Vue in a few months, faster and built from reusable pieces.",
    tags: ["Vue.js", "Keycloak IAM", "Web Performance"],
  },
  {
    period: "Jan 2019 to Sep 2021",
    company: "QOMPLX",
    role: "Front-End Engineer",
    summary:
      "Optimized QOMPLX:OS interfaces and account management for enterprise users (+15% interaction speed and design consistency). Unified 40 UI components into a centralized Storybook platform, saving $700/month, created frontend interview questions and take-home exercises, evaluated 30 candidates, and published a UI starter template that onboarded 8 new hires.",
      story: "I grew up as an engineer here, unifying scattered UI pieces into one Storybook and helping hire the next frontend engineers.",
    tags: ["Storybook", "Design Systems", "Mentoring"],
  },
  {
    period: "Sep 2017 to Sep 2018",
    company: "Pepulab LLC",
    role: "Front-End Engineer",
    summary:
      "One of two engineers building a job-posting platform frontend, homepage, authentication pages, and an employer-facing PWA. Cut bundle size by 65% and load times by 75% with lazy loading, caching, and minification, and used RxJS to process data asynchronously in the employer PWA (+17% session performance).",
      story: "My first engineering job, and still the best seat in the house: one of two engineers shipping a whole job platform, frontend and all.",
    tags: ["PWA", "RxJS", "Performance"],
  },
];

interface AwardEntry {
  title: string;
  meta: string;
  copy: string;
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
];

/**
 * Simple Icons slugs (cdn.simpleicons.org/{slug}) for watershed tech
 * logos in the stack lists. Verified live at implementation time;
 * names absent here (Amplitude, REST APIs, microservices)
 * render with a generic icon instead. AWS and Statsig are absent from
 * the current Simple Icons CDN, so proper local files are served from
 * public/tech instead (Simple Icons v13 glyph for AWS, v11 glyph for
 * Playwright, Statsig's own site logo mark, Theme UI's and Amplitude's
 * official icons);
 * values
 * starting with "/" are local
 * paths, resolved by simpleIconSrc below.
 */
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
