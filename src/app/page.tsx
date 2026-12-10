import Link from "next/link";
import {
  getAbout,
  getAboutCards,
  getAchievements,
  getProjects,
  getSkills,
} from "@/lib/data/firestore";
import { getArticles } from "@/lib/prismic/queries";
import { isFirebaseConfigured, missingFirebaseEnv } from "@/lib/firebase/client";
import { ArticleCard } from "@/components/article-card";
import { ContactForm } from "@/components/contact-form";

export const revalidate = 60;

export default async function Home() {
  const [about, aboutCards, skills, achievements, projects, articles] =
    await Promise.all([
      getAbout(),
      getAboutCards(),
      getSkills(),
      getAchievements(),
      getProjects(),
      getArticles(3),
    ]);

  const featuredProjects = projects.slice(0, 6);

  return (
    <>
      <section className="py-16">
        <p className="text-sm font-medium tracking-widest text-neutral-500 uppercase">
          Portfolio — rebuilt in Next.js
        </p>
        <h1 className="mt-4 text-5xl font-bold tracking-tight sm:text-6xl">
          Sai Nikhil Bheemanathini
        </h1>
        {about?.caption ? (
          // `caption` was rendered with [innerHTML] on the Angular site;
          // it is first-party Firestore content.
          <div
            className="mt-6 max-w-2xl text-lg text-neutral-300 [&_p]:mb-4"
            dangerouslySetInnerHTML={{ __html: about.caption }}
          />
        ) : (
          <p className="mt-6 max-w-2xl text-lg text-neutral-400">
            Projects and writing, now served by Next.js on Vercel.
          </p>
        )}
        {aboutCards[0] ? (
          <p className="mt-6 text-sm text-neutral-500">
            {aboutCards[0].jobTitle} · {aboutCards[0].company} ·{" "}
            {aboutCards[0].city}
            {aboutCards[0].state ? `, ${aboutCards[0].state}` : ""}
          </p>
        ) : null}
        {!isFirebaseConfigured ? (
          <p className="mt-8 max-w-2xl rounded-xl border border-dashed border-neutral-800 p-4 text-sm text-neutral-500">
            Firebase is not configured in this environment (missing:{" "}
            {missingFirebaseEnv.join(", ")}). Copy `.env.example` to
            `.env.local` and fill in the values from the old Angular
            portfolio&apos;s environment config.
          </p>
        ) : null}
      </section>

      {skills ? (
        <section className="py-8">
          <h2 className="text-2xl font-semibold tracking-tight">Skills</h2>
          {skills.caption ? (
            <p className="mt-3 max-w-2xl text-neutral-400">{skills.caption}</p>
          ) : null}
          {skills.specialities?.length ? (
            <ul className="mt-6 flex flex-wrap gap-2">
              {skills.specialities.map((speciality) => (
                <li
                  key={speciality.title}
                  className="rounded-full border border-neutral-800 px-3 py-1 text-sm text-neutral-300"
                >
                  {speciality.title}
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ) : null}

      {featuredProjects.length ? (
        <section className="py-8">
          <div className="flex items-baseline justify-between">
            <h2 className="text-2xl font-semibold tracking-tight">Projects</h2>
            <Link
              href="/projects"
              className="text-sm text-neutral-400 underline-offset-4 hover:text-neutral-100 hover:underline"
            >
              View all →
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {featuredProjects.map((project) => (
              <Link
                key={project.id ?? project.title}
                href={`/projects/${project.id}`}
                className="group rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6 transition-colors hover:border-neutral-600"
              >
                <h3 className="text-lg font-semibold">{project.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                  {project.shortInfo}
                </p>
                {project.tags?.length ? (
                  <p className="mt-4 text-xs text-neutral-500">
                    {project.tags.join(" · ")}
                  </p>
                ) : null}
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {achievements.length ? (
        <section className="py-8">
          <h2 className="text-2xl font-semibold tracking-tight">
            Achievements
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {achievements.map((achievement) => (
              <a
                key={achievement.id ?? achievement.title}
                href={achievement.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6 transition-colors hover:border-neutral-600"
              >
                <h3 className="font-semibold">{achievement.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  {achievement.caption}
                </p>
              </a>
            ))}
          </div>
        </section>
      ) : null}

      {articles.length ? (
        <section className="py-8">
          <div className="flex items-baseline justify-between">
            <h2 className="text-2xl font-semibold tracking-tight">
              Latest writing
            </h2>
            <Link
              href="/blog"
              className="text-sm text-neutral-400 underline-offset-4 hover:text-neutral-100 hover:underline"
            >
              All articles →
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>
      ) : null}

      <section id="contact" className="py-8">
        <h2 className="text-2xl font-semibold tracking-tight">Contact</h2>
        <div className="mt-6 max-w-xl">
          <ContactForm />
        </div>
      </section>

      <section className="my-8 rounded-2xl border border-dashed border-neutral-800 p-6">
        <h2 className="text-lg font-semibold">Looking for the old site?</h2>
        <p className="mt-2 text-sm leading-relaxed text-neutral-400">
          The original Angular portfolio (v1) is preserved on GitHub Pages:{" "}
          <a
            href="https://iamsainikhil.github.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-100 underline underline-offset-4"
          >
            iamsainikhil.github.io
          </a>
          .
        </p>
      </section>
    </>
  );
}
