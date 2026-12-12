import type { Metadata, Viewport } from "next";
import { Fira_Code } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { MotionConfig } from "motion/react";
import { PrismicPreview } from "@prismicio/next";
import { repositoryName } from "@/lib/prismic/client";
import { STACK_GROUPS } from "@/lib/content";
import { SITE, SITE_URL } from "@/lib/site";
import { ConsoleEasterEgg } from "@/components/console-easter-egg";
import { CustomCursor } from "@/components/custom-cursor";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

/**
 * Mono family, self-hosted at build time via next/font (Fira Code is
 * not on Fontshare): used for every mono role site-wide (labels,
 * chips, cursor) and for code/shell text in notes. Exposed as
 * --font-fira-code, consumed by the --font-mono token in globals.css.
 */
const firaCode = Fira_Code({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-fira-code",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sai Nikhil | Senior Software Engineer",
  description:
    SITE.description,
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://iamsainikhil.com",
  ),
  applicationName: "Sai Nikhil",
  authors: [{ name: "Sai Nikhil", url: "https://github.com/iamsainikhil" }],
  creator: "Sai Nikhil",
  publisher: "Sai Nikhil",
  keywords: [
    "Sai Nikhil",
    "Senior Software Engineer",
    "full-stack engineering",
    "React",
    "TypeScript",
    "Next.js",
    "web architecture",
    "experimentation",
    "AI developer tooling",
  ],
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    shortcut: "/favicon.ico",
  },
  alternates: {
    types: {
      "application/rss+xml": [
        { url: "/feed.xml", title: "Sai Nikhil | Notes (RSS)" },
      ],
      "text/plain": [
        { url: "/llms.txt", title: "Sai Nikhil - LLM-readable summary" },
      ],
    },
  },
  openGraph: {
    title: "Sai Nikhil | Senior Software Engineer",
    description:
      SITE.description,
    url: "/",
    siteName: "Sai Nikhil",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Sai Nikhil logo: Build. Ship. Automate.",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@iamsainikhil",
    creator: "@iamsainikhil",
    title: "Sai Nikhil | Senior Software Engineer",
    description:
      SITE.description,
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  // Media-scoped chrome colours follow the OS scheme (the in-page
  // toggle can diverge from it, which is fine: this only tints the
  // browser UI when the OS preference itself changes).
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5EFE5" },
    { media: "(prefers-color-scheme: dark)", color: "#0E100F" },
  ],
  colorScheme: "light dark",
};

/**
 * Site-wide structured data (schema.org): a Person profile and the
 * WebSite, so AI agents and search engines can answer who Sai is,
 * what he does, where he works/studied, and where else he is found
 * without having to infer it from prose. Article/Project pages add
 * their own BlogPosting/CreativeWork graphs referencing #person.
 */
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: SITE.name,
      alternateName: SITE.fullName,
      url: SITE_URL,
      image: `${SITE_URL}/avatar.png`,
      email: `mailto:${SITE.email}`,
      jobTitle: "Senior Software Engineer",
      description: SITE.description,
      worksFor: {
        "@type": "Organization",
        name: "Squarespace",
        url: "https://www.squarespace.com",
      },
      alumniOf: [
        {
          "@type": "EducationalOrganization",
          name: "University of Cincinnati",
        },
        {
          "@type": "EducationalOrganization",
          name: "Jawaharlal Nehru Technological University",
        },
      ],
      knowsAbout: STACK_GROUPS.flatMap((group) =>
        group.sections.flatMap((section) => section.items),
      ),
      sameAs: [
        ...SITE.socials.map((social) => social.href),
        "https://soundcloud.com/iamsainikhil",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE.name,
      description: SITE.description,
      inLanguage: "en-US",
      author: { "@id": `${SITE_URL}/#person` },
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

const FONTSHARE_CSS =
  "https://api.fontshare.com/v2/css?f[]=satoshi@400,500,600,700&f[]=cabinet-grotesk@500,700,800&f[]=brittney@400&display=swap";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={firaCode.variable}>
      <head>
        {/* Pre-paint theme resolution: a saved manual choice always
            wins; with none saved, follow the OS colour scheme. Runs
            before first paint so there is no light flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark")}}catch(e){}`,
          }}
        />
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="stylesheet" href={FONTSHARE_CSS} />
      </head>
      <body className="bg-cream font-body text-ink antialiased">
        <MotionConfig reducedMotion="user">
          <ConsoleEasterEgg />
          <CustomCursor />
          <div className="min-h-screen overflow-x-clip bg-cream">
            <div className="grain pointer-events-none fixed inset-0 z-50" aria-hidden="true" />
            <SiteHeader />
            <main style={{ viewTransitionName: "main-content" }}>{children}</main>
            <SiteFooter />
          </div>
        </MotionConfig>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <SpeedInsights />
        <Analytics />
        <PrismicPreview repositoryName={repositoryName} />
      </body>
    </html>
  );
}
