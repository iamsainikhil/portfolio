export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://iamsainikhil.com"
).replace(/\/+$/, "");

export const SITE = {
  name: "Sai Nikhil",
  fullName: "Sai Nikhil Bheemanathini",
  /** Default meta description: résumé summary without repeating the
   * name/title already carried by the page title tags. */
  description:
    "8+ years building high-performance full-stack web apps: architecture leadership, experimentation, and AI tooling from early startup to enterprise scale.",
  email: "hello@iamsainikhil.com",
  archiveUrl: "https://iamsainikhil.github.io/",
  socials: [
    {
      label: "Twitter",
      href: "https://twitter.com/iamsainikhil",
      slug: "x",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/iamsainikhil",
      slug: "linkedin",
    },
    {
      label: "GitHub",
      href: "https://github.com/iamsainikhil",
      slug: "github",
    },
  ],
} as const;

interface NavItem {
  label: string;
  href: string;
  /** Pathnames that should mark this item active (prefix match). */
  activePrefixes: string[];
}

// `/#contact` must stay absolute — bare `#contact` breaks on subpages.
export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "/about", activePrefixes: ["/about"] },
  { label: "Projects", href: "/projects", activePrefixes: ["/projects"] },
  { label: "Notes", href: "/blog", activePrefixes: ["/blog"] },
  { label: "Resume", href: "/resume", activePrefixes: ["/resume"] },
];

export const CONTACT_HREF = "/#contact";

/** Cal.com booking link as a `username/event-slug` path. Override with
 * NEXT_PUBLIC_CALCOM_LINK (slug or full cal.com URL) per environment. */
export const CALCOM_LINK = (
  process.env.NEXT_PUBLIC_CALCOM_LINK || "iamsainikhil/30min"
)
  .trim()
  .replace(/^https?:\/\/[^/]+/i, "")
  .replace(/^\/+|\/+$/g, "");

export const CALCOM_URL = `https://cal.com/${CALCOM_LINK}`;
