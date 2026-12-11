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
 * (Senior Software Engineer, 8 years — Squarespace, QOMPLX, Pepulab).
 * Anything data-backed (projects, articles, about-card education/role)
 * is fetched from Firestore/Prismic instead — see
 * docs/superdesign-revamp-plan.md §2/§3.
 */

export const HERO = {
  titleTop: "I build intelligent,",
  titleAccent: "expressive",
  titleScript: "digital systems.",
  subcopy:
    "Senior Software Engineer with 8 years building high-performance, full-stack web applications — architecture leadership and experimentation that deliver measurable growth.",
  exploring: [
    { label: "AI developer tooling", dotClass: "bg-terracotta" },
    { label: "Experimentation at scale", dotClass: "bg-gold" },
    { label: "Architecture & migrations", dotClass: "bg-sage" },
  ],
};

export interface ValueCard {
  title: string;
  copy: string;
  icon: LucideIcon;
}

/** Home “Tech with tenderness.” cards (Superdesign connected-home). */
export const HOME_VALUES: ValueCard[] = [
  {
    title: "Curiosity",
    copy: "Digging into legacy systems and new platforms alike — always looking for the more interesting question.",
    icon: Sparkles,
  },
  {
    title: "Empathy",
    copy: "Building with the people who use, maintain, and inherit the software — not just for them.",
    icon: HeartHandshake,
  },
  {
    title: "Experimentation",
    copy: "Shipping experiments that answer real questions, from Statsig A/B tests to AI-assisted workflows.",
    icon: Orbit,
  },
  {
    title: "Care",
    copy: "Performance budgets, accessibility, and code the next engineer can read at 2 a.m.",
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
    copy: "I prototype early and measure honestly — experiments across 11 product areas turned guesses into decisions.",
    icon: FlaskConical,
  },
  {
    title: "Care",
    copy: "I sweat the details that make software fast, resilient, and worth returning to — Core Web Vitals to code review.",
    icon: Leaf,
  },
];

export const ABOUT_INTRO =
  "Senior Software Engineer at Squarespace with 8 years of experience building high-performance, full-stack web applications that deliver measurable growth — from an early-stage startup to an enterprise platform.";

export const ABOUT_INTRO_2 =
  "I combine architecture leadership — RFCs, ADRs, and legacy migrations — with experimentation that lifted trial-to-subscription conversions by 12% and scheduling funnel conversions by 8%. At QOMPLX I unified 40 UI components into a shared Storybook platform; at Squarespace I mentor junior engineers and take part in hiring.";

export const ABOUT_INTRO_3 =
  "The best work, to me, is technically thoughtful and measurably useful — architecture that holds up, experiments that answer real questions, and products people trust every day.";

/** About “What I know well.” capability cards (resume-backed, no invented percentages). */
export interface Capability {
  title: string;
  copy: string;
  icon: LucideIcon;
}

export const CAPABILITIES: Capability[] = [
  {
    title: "Architecture leadership",
    copy: "RFCs and ADRs that modernize legacy systems — Client Emails rebuilt on React cut component complexity by 59%.",
    icon: Network,
  },
  {
    title: "Experimentation & growth",
    copy: "A/B and multivariate experiments across 11 product areas: +12% trial-to-subscription, +8% scheduling funnel.",
    icon: TrendingUp,
  },
  {
    title: "AI developer tooling",
    copy: "63 custom commands and 26 agent skills adopted by 14 engineers across 3 teams — median PR turnaround down ~40%.",
    icon: Bot,
  },
  {
    title: "Performance & quality",
    copy: "Bundle and load-time optimization (−65% bundle, −75% load at Pepulab) with Cypress, Playwright, and Lighthouse in the loop.",
    icon: Gauge,
  },
];

/** Full skills taxonomy from the resume (used on the resume page). */
export interface SkillGroup {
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

/** Condensed garden cards for the About page (curated from SKILL_GROUPS). */
export interface GardenGroup {
  title: string;
  items: string[];
}

export const GARDEN_GROUPS: GardenGroup[] = [
  {
    title: "Frontend",
    items: ["JavaScript", "TypeScript", "React", "Next.js", "Vue.js", "Angular"],
  },
  {
    title: "Backend & Architecture",
    items: ["Node.js", "Python", "PHP", "GraphQL", "REST APIs", "Microservices"],
  },
  {
    title: "Data, Cloud & DevOps",
    items: ["PostgreSQL", "MySQL", "MongoDB", "AWS", "Docker", "Terraform", "CI/CD"],
  },
  {
    title: "Quality, Experimentation & AI",
    items: ["Statsig", "A/B Testing", "Datadog", "Sentry", "Cypress", "Playwright", "AI tooling"],
  },
];

export interface ExperienceEntry {
  period: string;
  company: string;
  role: string;
  summary: string;
  tags: string[];
}

/** Work history from the resume, newest first. Home shows the first four; Resume shows all five. */
export const EXPERIENCE: ExperienceEntry[] = [
  {
    period: "Aug 2023 — Present",
    company: "Squarespace",
    role: "Senior Software Engineer",
    summary:
      "Leading architectural overhauls of core dashboard UI and high-traffic pages (+12% trial-to-subscription conversions). Authored the RFCs and ADR modernizing legacy Client Emails on React (−59% component complexity, +30% API performance), and shipped an AI developer-tooling kit — 63 custom commands, 26 agent skills, 5 MCP integrations — adopted by 14 engineers across 3 teams, cutting median PR turnaround by ~40%. Mentoring 4 junior engineers; 10+ technical interviews.",
    tags: ["React", "RFCs & ADRs", "AI Tooling", "Experimentation"],
  },
  {
    period: "Nov 2021 — Aug 2023",
    company: "Squarespace",
    role: "Software Engineer",
    summary:
      "Built and launched A/B and multivariate experiments across 11 product areas (+8% scheduling funnel conversion). Consolidated 23 legacy flags into 14 Statsig experiments (−20% technical debt), and spearheaded the Acuity client scheduling page revamp across 3 teams — modular customization now used by 45% of customers.",
    tags: ["Statsig", "A/B Testing", "Experimentation"],
  },
  {
    period: "Sep 2021 — Nov 2021",
    company: "QOMPLX",
    role: "Senior Front-End Engineer",
    summary:
      "Migrated 6 Keycloak IAM authentication templates (login, signup, password reset, OAuth, 2FA, email/password update) from FTL to Vue — enabling code splitting and reusable components while improving web performance by 35%.",
    tags: ["Vue.js", "Keycloak IAM", "Web Performance"],
  },
  {
    period: "Jan 2019 — Sep 2021",
    company: "QOMPLX",
    role: "Front-End Engineer",
    summary:
      "Optimized QOMPLX:OS interfaces and account management for enterprise users (+15% interaction speed and design consistency). Unified 40 UI components into a centralized Storybook platform — saving $700/month — created frontend interview questions and take-home exercises, evaluated 30 candidates, and published a UI starter template that onboarded 8 new hires.",
    tags: ["Storybook", "Design Systems", "Mentoring"],
  },
  {
    period: "Sep 2017 — Sep 2018",
    company: "Pepulab LLC",
    role: "Front-End Engineer",
    summary:
      "One of two engineers building a job-posting platform frontend — homepage, authentication pages, and an employer-facing PWA. Cut bundle size by 65% and load times by 75% with lazy loading, caching, and minification, and used RxJS to process data asynchronously in the employer PWA (+17% session performance).",
    tags: ["PWA", "RxJS", "Performance"],
  },
];

export interface AwardEntry {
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
