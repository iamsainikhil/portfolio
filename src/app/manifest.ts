import type { MetadataRoute } from "next";

/**
 * Web app manifest: installable-site identity in the brand palette,
 * with the blob logo at every platform size.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sai Nikhil",
    short_name: "Sai Nikhil",
    description:
      "Sai Nikhil, Senior Software Engineer with 8 years building high-performance, full-stack web applications. Architecture, experimentation, and AI developer tooling at Squarespace and QOMPLX.",
    start_url: "/",
    display: "standalone",
    background_color: "#F5EFE5",
    theme_color: "#F5EFE5",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/avatar.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
