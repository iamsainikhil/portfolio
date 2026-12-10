import type { Metadata } from "next";
import { PrismicPreview } from "@prismicio/next";
import { repositoryName } from "@/lib/prismic/client";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sai Nikhil Bheemanathini — Portfolio",
  description:
    "Portfolio of Sai Nikhil Bheemanathini: projects and achievements from Firebase, articles from Prismic, and the archived Angular v1 site.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://iamsainikhil.com",
  ),
};

const ARCHIVE_URL = "https://iamsainikhil.github.io/";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-neutral-950 font-sans text-neutral-100 antialiased">
        <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col px-6">
          <header className="flex items-center justify-between py-6">
            <a href="/" className="text-lg font-semibold tracking-tight">
              Sai Nikhil Bheemanathini
            </a>
            <nav className="flex items-center gap-6 text-sm text-neutral-400">
              <a href="/projects" className="transition-colors hover:text-neutral-100">
                Projects
              </a>
              <a href="/blog" className="transition-colors hover:text-neutral-100">
                Blog
              </a>
              <a href="#contact" className="transition-colors hover:text-neutral-100">
                Contact
              </a>
              <a
                href={ARCHIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-neutral-100"
              >
                Archive (v1)
              </a>
            </nav>
          </header>

          <main className="flex flex-1 flex-col">{children}</main>

          <footer className="border-t border-neutral-900 py-6 text-sm text-neutral-500">
            © {new Date().getFullYear()} Sai Nikhil Bheemanathini
          </footer>
        </div>
        <PrismicPreview repositoryName={repositoryName} />
      </body>
    </html>
  );
}
