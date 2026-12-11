export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://iamsainikhil.com"
).replace(/\/+$/, "");

export const SITE = {
  name: "Sai Nikhil",
  fullName: "Sai Nikhil Bheemanathini",
  email: "hello@iamsainikhil.com",
  archiveUrl: "https://iamsainikhil.github.io/",
  socials: [
    { label: "Twitter", href: "https://twitter.com/iamsainikhil" },
    { label: "LinkedIn", href: "https://linkedin.com/in/iamsainikhil" },
    { label: "GitHub", href: "https://github.com/iamsainikhil" },
  ],
} as const;

export interface NavItem {
  label: string;
  href: string;
  /** Pathnames that should mark this item active (prefix match). */
  activePrefixes: string[];
}

/**
 * Matches the Superdesign navigation. Note the absolute anchors:
 * `/#work` and `/#contact` must stay absolute so they work from
 * subpages (/blog, /projects, ...), bare `#contact` breaks there.
 */
export const NAV_ITEMS: NavItem[] = [
  { label: "Selected work", href: "/#work", activePrefixes: ["/projects"] },
  { label: "About", href: "/about", activePrefixes: ["/about"] },
  { label: "Notes", href: "/blog", activePrefixes: ["/blog"] },
  { label: "Resume", href: "/resume", activePrefixes: ["/resume"] },
];

export const CONTACT_HREF = "/#contact";
