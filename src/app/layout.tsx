import type { Metadata, Viewport } from "next";
import { Fira_Code } from "next/font/google";
import { MotionConfig } from "motion/react";
import { PrismicPreview } from "@prismicio/next";
import { repositoryName } from "@/lib/prismic/client";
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
    "Sai Nikhil, Senior Software Engineer with 8 years building high-performance, full-stack web applications. Architecture, experimentation, and AI developer tooling at Squarespace and QOMPLX.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://iamsainikhil.com",
  ),
  applicationName: "Sai Nikhil",
  authors: [{ name: "Sai Nikhil", url: "https://github.com/iamsainikhil" }],
  creator: "Sai Nikhil",
  publisher: "Sai Nikhil",
  keywords: [
    "Sai Nikhil",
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
    },
  },
  openGraph: {
    title: "Sai Nikhil | Senior Software Engineer",
    description:
      "Sai Nikhil, Senior Software Engineer with 8 years building high-performance, full-stack web applications. Architecture, experimentation, and AI developer tooling at Squarespace and QOMPLX.",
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
      "Sai Nikhil, Senior Software Engineer with 8 years building high-performance, full-stack web applications. Architecture, experimentation, and AI developer tooling at Squarespace and QOMPLX.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#F5EFE5",
  colorScheme: "light",
};

const FONTSHARE_CSS =
  "https://api.fontshare.com/v2/css?f[]=satoshi@400,500,600,700&f[]=cabinet-grotesk@500,700,800&f[]=brittney@400&display=swap";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={firaCode.variable}>
      <head>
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
        <PrismicPreview repositoryName={repositoryName} />
      </body>
    </html>
  );
}
