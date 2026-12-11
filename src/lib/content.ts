import {
  Compass,
  FlaskConical,
  HeartHandshake,
  Leaf,
  Orbit,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

/**
 * Static copy transcribed from the Superdesign drafts.
 * Anything data-backed (projects, articles, skills, achievements,
 * about/education) is fetched from Firestore/Prismic instead —
 * see docs/superdesign-revamp-plan.md §2/§3.
 */

export const HERO = {
  eyebrowFallbackLocation: "India / everywhere",
  titleTop: "I build intelligent,",
  titleAccent: "expressive",
  titleScript: "digital systems.",
  subcopy:
    "Software engineer & designer blending creative thinking with clean code. I turn complex problems into elegant, human-centered solutions.",
  exploring: [
    { label: "Generative systems", dotClass: "bg-terracotta" },
    { label: "Human-centered AI", dotClass: "bg-gold" },
    { label: "Digital wellbeing", dotClass: "bg-sage" },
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
    copy: "Always looking for the unexpected connection and the more interesting question.",
    icon: Sparkles,
  },
  {
    title: "Empathy",
    copy: "Designing with people, not just for them, through listening and shared ownership.",
    icon: HeartHandshake,
  },
  {
    title: "Experimentation",
    copy: "Using emerging tools as material for discovery, not decoration.",
    icon: Orbit,
  },
  {
    title: "Care",
    copy: "Making things that are sustainable, accessible, and worth returning to.",
    icon: Leaf,
  },
];

/** About “More than output.” cards (Superdesign about). */
export const ABOUT_VALUES: ValueCard[] = [
  {
    title: "Direction",
    copy: "I help teams find the clearest path through ambiguous product and technical problems.",
    icon: Compass,
  },
  {
    title: "Empathy",
    copy: "I listen closely, communicate openly, and design with people rather than just for them.",
    icon: HeartHandshake,
  },
  {
    title: "Experimentation",
    copy: "I prototype early, test ideas quickly, and use emerging technology as creative material.",
    icon: FlaskConical,
  },
  {
    title: "Care",
    copy: "I sweat the details that make products accessible, resilient, and worth returning to.",
    icon: Leaf,
  },
];

export const ABOUT_INTRO =
  "My work lives at the intersection of engineering, product thinking, and visual expression. I enjoy taking complicated ideas and shaping them into experiences that feel intuitive, purposeful, and a little unexpected.";

export const ABOUT_INTRO_2 =
  "I care about the details people notice immediately and the invisible ones they never should. Whether I’m designing a product system, building an interactive experiment, or working with intelligent tools, I aim for clarity without losing character.";

export const ABOUT_INTRO_3 =
  "The best work, to me, is both technically thoughtful and deeply human — something that solves a real problem while still leaving room for curiosity.";
