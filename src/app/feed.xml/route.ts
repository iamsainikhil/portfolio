import * as prismic from "@prismicio/client";
import { getArticles } from "@/lib/prismic/queries";
import { SITE, SITE_URL } from "@/lib/site";

export const revalidate = 3600;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function cdata(value: string): string {
  return `<![CDATA[${value.replace(/\]\]>/g, "]]]]><![CDATA[>")}]]>`;
}

function mimeFromUrl(url: string): string {
  const path = url.split("?")[0].toLowerCase();
  if (path.endsWith(".png")) return "image/png";
  if (path.endsWith(".webp")) return "image/webp";
  if (path.endsWith(".gif")) return "image/gif";
  return "image/jpeg";
}

/**
 * RSS 2.0 feed for the Notes/Blog, generated from Prismic articles.
 * Served at /feed.xml and discoverable via the layout metadata
 * alternates. No mailing list involved, feed readers poll this.
 */
export async function GET() {
  const articles = await getArticles(100);
  const feedUrl = `${SITE_URL}/feed.xml`;
  const lastBuildDate = new Date().toUTCString();

  const items = articles
    .filter((article) => article.uid)
    .map((article) => {
      const link = `${SITE_URL}/blog/${article.uid}`;
      const title = prismic.asText(article.data.title) || article.uid || "Untitled";
      const excerpt = prismic.asText(article.data.excerpt);
      const dateRaw = article.data.created ?? article.first_publication_date;
      const date = dateRaw ? new Date(dateRaw) : null;
      const pubDate =
        date && !Number.isNaN(date.getTime()) ? date.toUTCString() : null;
      const image = article.data.article_image;
      const enclosure =
        prismic.isFilled.image(image) && image.url
          ? `\n      <enclosure url="${escapeXml(image.url)}" type="${mimeFromUrl(image.url)}" />` +
            `\n      <media:content url="${escapeXml(image.url)}" medium="image" />`
          : "";

      return `    <item>
      <title>${escapeXml(title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      ${pubDate ? `<pubDate>${pubDate}</pubDate>\n      ` : ""}<description>${escapeXml(excerpt)}</description>
      <content:encoded>${cdata(`<p>${escapeXml(excerpt)}</p><p><a href="${escapeXml(link)}">Read the full note &rarr;</a></p>`)}</content:encoded>${enclosure}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>${escapeXml(`${SITE.name} | Notes`)}</title>
    <link>${escapeXml(SITE_URL)}</link>
    <description>Field notes on full-stack engineering, experimentation, architecture, and AI developer tooling.</description>
    <language>en-us</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <managingEditor>${escapeXml(SITE.email)} (${escapeXml(SITE.fullName)})</managingEditor>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
