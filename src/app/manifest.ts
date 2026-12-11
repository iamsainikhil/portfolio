import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/**
 * Web app manifest: installable-site identity in the brand palette,
 * with the blob logo at every platform size.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sai Nikhil",
    short_name: "Sai Nikhil",
    description:
      SITE.description,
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
