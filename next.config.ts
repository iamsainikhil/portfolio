import type { NextConfig } from "next";

// Apex routing (ex-gateway): rewrites proxy sibling apps under this
// domain; redirects send the browser to their deployments.
const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Prismic-hosted article/author images (see blog/next.config.js)
      { protocol: "https", hostname: "images.prismic.io" },
      { protocol: "https", hostname: "*.prismic.io" },
      { protocol: "https", hostname: "prismic-io.s3.amazonaws.com" },
      // Firebase Storage-hosted project/achievement images
      { protocol: "https", hostname: "firebasestorage.googleapis.com" },
      { protocol: "https", hostname: "storage.googleapis.com" },
      // Project `imageUrl`s in Firestore are all GitHub raw-content URLs
      // (verified: every current project uses this host)
      { protocol: "https", hostname: "raw.githubusercontent.com" },
    ],
  },
  async rewrites() {
    return [
      {
        source: "/qr-canvas",
        destination: "https://qrcanvas.vercel.app/qr-canvas",
      },
      {
        source: "/qr-canvas/:path*",
        destination: "https://qrcanvas.vercel.app/qr-canvas/:path*",
      },
      {
        source: "/short-links",
        destination: "https://short-links-iamsainikhil.vercel.app/short-links",
      },
      {
        source: "/short-links/:path*",
        destination: "https://short-links-iamsainikhil.vercel.app/short-links/:path*",
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/weather-react",
        destination: "https://weather-react-iamsainikhil.vercel.app/",
        permanent: false,
      },
      {
        source: "/weather-react/:path*",
        destination: "https://weather-react-iamsainikhil.vercel.app/:path*",
        permanent: false,
      },
      {
        source: "/trimtube",
        destination: "https://trimtube.vercel.app/",
        permanent: false,
      },
      {
        source: "/trimtube/:path*",
        destination: "https://trimtube.vercel.app/:path*",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
