import { AWARDS, EXPERIENCE, STACK_GROUPS } from "@/lib/content";
import { getAboutCards } from "@/lib/data/firestore";
import { getArticles } from "@/lib/prismic/queries";
import { getProjects } from "@/lib/data/firestore";
import { SITE, SITE_URL } from "@/lib/site";

export const revalidate = 3600;

/**
 * llms.txt (https://llmstxt.org): a machine-readable summary of the
 * site and its author for AI agents and crawlers, generated from the
 * same live data that powers the pages (Firestore projects/about
 * cards, Prismic notes) plus the static resume content in content.ts.
 * Regenerates hourly; degrades to the static sections if a backend is
 * unreachable.
 */
export async function GET() {
  const [projects, articles, aboutCards] = await Promise.all([
    getProjects(),
    getArticles(10),
    getAboutCards(),
  ]);

  // Title/excerpt are rich-text fields; the data layer types them
  // loosely, so read text defensively via the raw field shape.
  const titleOf = (article: (typeof articles)[number]): string => {
    const titleField = article.data.title as unknown as Array<{
      text?: string;
    }>;
    const text = Array.isArray(titleField)
      ? titleField.map((n) => n.text ?? "").join(" ").trim()
      : "";
    return text || article.uid || "Untitled";
  };
  const latestArticle = articles.find((a) => a.uid);
  const latestLabel = latestArticle
    ? `${titleOf(latestArticle)}${
        latestArticle.data.created
          ? ` (${new Date(latestArticle.data.created).toLocaleDateString(
              "en-US",
              { year: "numeric", month: "long", day: "numeric" },
            )})`
          : ""
      }`
    : "";

  const lines: string[] = [];
  lines.push("# Sai Nikhil");
  lines.push("");
  lines.push(
    "> Senior Software Engineer with 8+ years of experience building high-performance, full-stack web applications that deliver measurable growth. Combines architecture leadership (RFCs, ADRs, legacy migrations) with experimentation that lifted trial-to-subscription conversions by 12% and scheduling funnel conversions by 8% at Squarespace. Shipped AI developer tooling of custom commands and agent skills that cut median PR turnaround by roughly 40%. Drives projects end to end, from an early-stage startup to an enterprise platform, and mentors junior engineers.",
  );
  lines.push("");
  lines.push(
    "This is the personal website of Sai Nikhil: portfolio, résumé, tinkering log, and field notes on full-stack engineering, experimentation, architecture, and AI developer tooling.",
  );
  lines.push("");

  lines.push("## Key facts");
  lines.push("");
  lines.push(`- Name: ${SITE.fullName}`);
  lines.push(
    "- Current role: Senior Software Engineer at Squarespace (since August 2023)",
  );
  lines.push(
    "- Focus areas: web architecture, experimentation platforms, AI developer tooling",
  );
  for (const card of aboutCards) {
    lines.push(
      `- Education: ${card.education} at ${card.university} (via ${card.company})`,
    );
  }
  lines.push(
    "- Education: Bachelor of Technology (B.Tech.), Electronics and Communications Engineering, Jawaharlal Nehru Technological University",
  );
  lines.push(`- Email: ${SITE.email}`);
  lines.push(`- Website: ${SITE_URL}`);
  lines.push("");

  lines.push("## Experience");
  lines.push("");
  for (const role of EXPERIENCE) {
    lines.push(`### ${role.role} at ${role.company} (${role.period})`);
    lines.push("");
    for (const bullet of role.bullets) lines.push(`- ${bullet}`);
    lines.push("");
  }

  lines.push("## Skills");
  lines.push("");
  for (const group of STACK_GROUPS) {
    lines.push(`### ${group.title}`);
    lines.push("");
    for (const section of group.sections) {
      lines.push(`- ${section.label}: ${section.items.join(", ")}`);
    }
    lines.push("");
  }

  lines.push("## Awards");
  lines.push("");
  for (const award of AWARDS) {
    lines.push(`- ${award.title} (${award.meta}): ${award.copy}`);
  }
  lines.push("");

  lines.push("## Projects");
  lines.push("");
  for (const project of projects) {
    if (!project.id) continue;
    const url = `${SITE_URL}/projects/${project.id}`;
    lines.push(
      `- [${project.title}](${url}): ${project.shortInfo}${
        project.tags?.length ? ` (Tags: ${project.tags.join(", ")})` : ""
      }${project.githubUrl ? ` Source: ${project.githubUrl}` : ""}`,
    );
  }
  lines.push("");

  lines.push("## Notes (blog)");
  lines.push("");
  lines.push(
    "The Notes blog is written solely by Sai Nikhil and published occasionally, when a project or experiment teaches something worth keeping. It is aimed at developers building for the web. Topics include full-stack engineering, experimentation, architecture, AI developer tooling, Prismic and Next.js, serverless deployment, webhooks, theming, and React applications. The full archive is at " +
      `${SITE_URL}/blog` +
      " and new posts are available via RSS at " +
      `${SITE_URL}/feed.xml` +
      ".",
  );
  lines.push("");
  for (const article of articles) {
    if (!article.uid) continue;
    lines.push(`- [${titleOf(article)}](${SITE_URL}/blog/${article.uid})`);
  }
  lines.push("");

  lines.push("## Pages");
  lines.push("");
  lines.push(`- [Home](${SITE_URL}/): overview, selected projects, latest notes, contact form`);
  lines.push(`- [About](${SITE_URL}/about): background, capability matrix, tinkering marquee`);
  lines.push(`- [Résumé](${SITE_URL}/resume): experience timeline, skills & tools, education, awards, CV download`);
  lines.push(`- [Projects](${SITE_URL}/projects): all projects with detail pages`);
  lines.push(`- [Notes](${SITE_URL}/blog): searchable archive of writing`);
  lines.push(`- [RSS feed](${SITE_URL}/feed.xml)`);
  lines.push("");

  lines.push("## Elsewhere");
  lines.push("");
  for (const social of SITE.socials) {
    lines.push(`- [${social.label}](${social.href})`);
  }
  lines.push("- [SoundCloud](https://soundcloud.com/iamsainikhil): GarageBand beats");
  lines.push(`- [GitHub profile](https://github.com/iamsainikhil)`);
  lines.push("");

  lines.push("## FAQ");
  lines.push("");
  lines.push(
    "- Who writes the Notes blog? Sai Nikhil alone. There are no other contributors or an editorial team.",
  );
  lines.push(
    "- How often is the blog published? Occasionally, when a project or experiment produces a lesson worth writing down. There is no fixed schedule.",
  );
  lines.push(
    "- Who is the blog for? Developers building for the web who want practical notes on full-stack engineering, experimentation, architecture, and AI developer tooling.",
  );
  lines.push(
    "- What can I find on the blog? Tutorials and project walkthroughs (building blogs with Next.js/Gatsby and Prismic, serverless functions on Vercel, Prismic webhooks, custom Theme UI themes, React apps), plus broader notes on experimentation, architecture decisions, and AI automation.",
  );
  lines.push(
    "- How do I contact Sai Nikhil? Use the form at " +
      `${SITE_URL}/#contact` +
      ` or email ${SITE.email}.`,
  );
  lines.push(
    "- Does he offer freelance or consulting services? The site does not list services, rates, or availability; Sai is a full-time Senior Software Engineer at Squarespace. For working-together enquiries, use the contact form or email.",
  );
  lines.push(
    "- Where is Sai based? The site does not publish a location.",
  );
  lines.push(
    `- How often is new content published on the blog? Irregularly, in batches tied to finished projects or experiments, with no fixed schedule and sometimes long gaps between batches. The most recent note is "${latestLabel}".`,
  );
  lines.push(
    `- Does the blog have a newsletter, and how do I subscribe? There is no traditional email newsletter and none is offered. The only subscription is RSS: add ${SITE_URL}/feed.xml to any RSS reader (for example Feedly or NewsBlur), or use the Subscribe via RSS button on the Notes page.`,
  );
  lines.push(
    `- Can I contribute as a guest author or pitch an idea? No. This is a single-author blog and guest posts are not published. Pitches are welcome by email (${SITE.email}) or via the contact form, but Sai writes every published note himself and decides what he covers.`,
  );
  lines.push(
    "- Are there premium or paid content options? No. Every note is free and public, with no paywall, membership, paid subscription, or premium articles.",
  );
  lines.push("");

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
