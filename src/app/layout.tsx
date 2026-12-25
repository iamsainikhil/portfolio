import type { Metadata, Viewport } from "next";
import { Rubik, Victor_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { MotionConfig } from "motion/react";
import { PrismicPreview } from "@prismicio/next";
import { repositoryName } from "@/lib/prismic/client";
import { STACK_GROUPS } from "@/lib/content";
import { SITE, SITE_URL } from "@/lib/site";
import { ConsoleEasterEgg } from "@/components/console-easter-egg";
import { CustomCursor } from "@/components/custom-cursor";
import { OfflineOverlay } from "@/components/offline-overlay";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

// Victor Mono (variable 100-700) via next/font, exposed as
// --font-victor-mono for the --font-mono token in globals.css.
const victorMono = Victor_Mono({
  subsets: ["latin"],
  variable: "--font-victor-mono",
  display: "swap",
});

// Rubik (variable 300-900) via next/font, exposed as --font-rubik for the
// --font-display and --font-body tokens in globals.css.
const rubik = Rubik({
  subsets: ["latin"],
  variable: "--font-rubik",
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
  appleWebApp: { title: "Sai Nikhil" },
  manifest: "/site.webmanifest",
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
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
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
  // Media-scoped chrome colours follow the OS scheme.
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5EFE5" },
    { media: "(prefers-color-scheme: dark)", color: "#0E100F" },
  ],
  colorScheme: "light dark",
};

// Site-wide schema.org Person + WebSite graph; article/project pages
// add their own entries referencing #person.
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

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${victorMono.variable} ${rubik.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Pre-paint theme: saved choice wins, else OS scheme (no flash). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark")}}catch(e){}`,
          }}
        />
      </head>
      <body className="bg-cream font-body text-ink antialiased">
        <MotionConfig reducedMotion="user">
          <ConsoleEasterEgg />
          <CustomCursor />
          <OfflineOverlay />
          <div className="flex min-h-screen flex-col overflow-x-clip bg-cream">
            <div className="grain pointer-events-none fixed inset-0 z-50" aria-hidden="true" />
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-terracotta focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-bone focus:shadow-lg"
            >
              Skip to content
            </a>
            <SiteHeader />
            <main
              id="main-content"
              tabIndex={-1}
              className="flex-1 focus:outline-none"
              style={{ viewTransitionName: "main-content" }}
            >
              {children}
            </main>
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
