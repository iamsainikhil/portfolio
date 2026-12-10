import type * as prismic from "@prismicio/client";
import { PrismicRichText } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";
import type { ArticleSlice } from "@/lib/prismic/types";
import { linkResolver } from "@/lib/prismic/client";

/**
 * Minimal slice-zone renderer for the legacy blog slices
 * (blog/slices/*). Unknown slices render nothing instead of crashing —
 * port the richer slice components (Banner, etc.) from the blog repo
 * as the design matures.
 */
function RichTextField({ field }: { field: unknown }) {
  if (!field) return null;
  return (
    <PrismicRichText
      field={field as prismic.RichTextField}
      linkResolver={linkResolver}
      components={{
        paragraph: ({ children }) => <p className="my-4 leading-relaxed">{children}</p>,
        heading1: ({ children }) => <h2 className="mt-10 mb-4 text-3xl font-bold">{children}</h2>,
        heading2: ({ children }) => <h3 className="mt-8 mb-3 text-2xl font-semibold">{children}</h3>,
        heading3: ({ children }) => <h4 className="mt-6 mb-2 text-xl font-semibold">{children}</h4>,
        preformatted: ({ text }) => (
          <pre className="my-6 overflow-x-auto rounded-xl bg-neutral-900 p-4 text-sm">
            <code>{text}</code>
          </pre>
        ),
      }}
    />
  );
}

export function ArticleBody({ slices }: { slices: ArticleSlice[] }) {
  return (
    <div>
      {slices.map((slice, index) => {
        const key = `${slice.slice_type}-${index}`;
        switch (slice.slice_type) {
          case "text":
            return (
              <section key={key}>
                <RichTextField field={slice.primary.text} />
              </section>
            );
          case "content":
            return (
              <section key={key}>
                <RichTextField field={slice.primary.content} />
              </section>
            );
          case "code":
            return (
              <section key={key}>
                <RichTextField field={slice.primary.code} />
              </section>
            );
          case "alert":
            return (
              <aside
                key={key}
                className="my-6 rounded-xl border border-neutral-700 bg-neutral-900 p-4"
              >
                <RichTextField field={slice.primary.content} />
              </aside>
            );
          case "image":
            return (
              <section key={key} className="my-6 grid gap-4">
                {slice.items.map((item, itemIndex) => {
                  const image = item.image as prismic.ImageField | undefined;
                  return image ? (
                    <PrismicNextImage
                      key={itemIndex}
                      field={image}
                      className="w-full rounded-xl"
                    />
                  ) : null;
                })}
              </section>
            );
          case "banner": {
            const image =
              (slice.primary.image as prismic.ImageField | undefined) ??
              (slice.items[0]?.image as prismic.ImageField | undefined);
            return image ? (
              <PrismicNextImage
                key={key}
                field={image}
                className="my-6 w-full rounded-xl"
                priority
              />
            ) : null;
          }
          case "embed": {
            const url = slice.primary.embed_url;
            const title = slice.primary.embed_title;
            return typeof url === "string" && url ? (
              <section key={key} className="my-6">
                <iframe
                  src={url}
                  title={typeof title === "string" ? title : "Embedded content"}
                  className="aspect-video w-full rounded-xl border border-neutral-800"
                  loading="lazy"
                />
              </section>
            ) : null;
          }
          case "meta_information":
          case "raw_text":
            // Metadata only / legacy — nothing to render.
            return null;
          default:
            return null;
        }
      })}
    </div>
  );
}
