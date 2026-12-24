import type { NextConfig } from "next";

// Apex routing (ex-gateway): rewrites proxy sibling apps under this
// domain; redirects send the browser to their deployments.
const nextConfig: NextConfig = {
  experimental: {
    // Keep recently visited routes in the client router cache so
    // returning to a list or re-opening a card does not refetch the
    // RSC payload (defaults: dynamic 0s, static 5min).
    staleTimes: {
      dynamic: 30,
      static: 300,
    },
  },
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
      {
        source: "/dev-agent-kit",
        destination: "https://dev-agent-kit-site.vercel.app/dev-agent-kit",
      },
      {
        source: "/dev-agent-kit/:path*",
        destination: "https://dev-agent-kit-site.vercel.app/dev-agent-kit/:path*",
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
      // Legacy blog subdomain (blog.iamsainikhil.com) redirects to the
      // blog section on the apex domain.
      {
        source: "/",
        destination: "https://iamsainikhil.com/blog",
        permanent: true,
        has: [{ type: "host", value: "blog.iamsainikhil.com" }],
      },
      {
        source: "/article/:uid",
        destination: "https://iamsainikhil.com/blog/:uid",
        permanent: true,
        has: [{ type: "host", value: "blog.iamsainikhil.com" }],
      },
      {
        source: "/category/:uid",
        destination: "https://iamsainikhil.com/blog/category/:uid",
        permanent: true,
        has: [{ type: "host", value: "blog.iamsainikhil.com" }],
      },
      {
        source: "/tag/:uid",
        destination: "https://iamsainikhil.com/blog/tag/:uid",
        permanent: true,
        has: [{ type: "host", value: "blog.iamsainikhil.com" }],
      },
    ];
  },
};

export default nextConfig;
