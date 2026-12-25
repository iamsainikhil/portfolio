import * as prismic from "@prismicio/client";
import { PrismicRichText } from "@prismicio/react";
import type { ArticleSlice } from "@/lib/prismic/types";
import { linkResolver } from "@/lib/prismic/client";
import { ZoomableImage } from "@/components/image-lightbox";

// ImageField is a union; only filled fields carry url/dimensions.
type FilledImage = {
  url?: string;
  alt?: string | null;
  dimensions?: { width: number; height: number };
};

function zoomableProps(image: prismic.ImageField) {
  const filled = image as FilledImage;
  if (!filled.url) return null;
  return {
    src: filled.url,
    alt: filled.alt ?? "",
    width: filled.dimensions?.width,
    height: filled.dimensions?.height,
  };
}

// Slice-zone renderer for legacy blog slices; unknown slices render
// nothing instead of crashing.
function RichTextField({ field }: { field: unknown }) {
  if (!field) return null;
  return (
    <PrismicRichText
      field={field as prismic.RichTextField}
      linkResolver={linkResolver}
      components={{
        paragraph: ({ children }) => (
          <p className="my-4 leading-relaxed text-ink/85">{children}</p>
        ),
        heading1: ({ children }) => (
          <h2 className="mt-12 mb-4 font-display text-4xl font-bold tracking-tight text-ink">
            {children}
          </h2>
        ),
        heading2: ({ children }) => (
          <h3 className="mt-10 mb-3 font-display text-3xl font-bold tracking-tight text-ink">
            {children}
          </h3>
        ),
        heading3: ({ children }) => (
          <h4 className="mt-8 mb-2 font-display text-2xl font-semibold tracking-tight text-ink">
            {children}
          </h4>
        ),
        heading4: ({ children }) => (
          <h5 className="mt-6 mb-2 font-display text-xl font-semibold text-ink">
            {children}
          </h5>
        ),
        preformatted: ({ text }) => (
          <pre className="my-6 overflow-x-auto rounded-lg border border-white/10 bg-[#28342D] p-5 font-mono text-sm leading-relaxed text-bone dark:bg-[#161917]">
            <code>{text}</code>
          </pre>
        ),
        // Resolve the href from the link field (the serializer props
        // carry no href). Page links open in a new tab; in-page anchors
        // and mail/tel links stay in the same tab. Unresolvable links
        // render as plain text.
        hyperlink: ({ children, node }) => {
          const href = prismic.asLink(node.data, { linkResolver });
          if (!href) return <>{children}</>;
          const staysInTab =
            href.startsWith("#") ||
            href.startsWith("mailto:") ||
            href.startsWith("tel:");
          return (
            <a
              href={href}
              {...(staysInTab
                ? {}
                : { target: "_blank", rel: "noopener noreferrer" })}
              className="font-medium text-terracotta underline decoration-terracotta/40 underline-offset-4 transition hover:text-clay"
            >
              {children}
            </a>
          );
        },
        image: ({ node }) => (
          <div className="my-6">
            <ZoomableImage
              src={node.url}
              alt={node.alt ?? ""}
              width={node.dimensions?.width}
              height={node.dimensions?.height}
              className="rounded-lg ring-1 ring-ink/10"
            />
            {node.copyright ? (
              <p className="mt-2 text-center text-xs text-muted-foreground">
                {node.copyright}
              </p>
            ) : null}
          </div>
        ),
        listItem: ({ children }) => (
          <li className="my-1.5 ml-5 list-disc leading-relaxed text-ink/85 marker:text-terracotta">
            {children}
          </li>
        ),
        oListItem: ({ children }) => (
          <li className="my-1.5 ml-5 list-decimal leading-relaxed text-ink/85 marker:text-terracotta">
            {children}
          </li>
        ),
        strong: ({ children }) => (
          <strong className="font-bold text-ink">{children}</strong>
        ),
        label: ({ node, children }) =>
          node.data.label === "codespan" ? (
            <code className="rounded-sm bg-ink/[0.06] px-1.5 py-0.5 font-mono text-[0.85em] font-medium text-ink ring-1 ring-ink/10">
              {children}
            </code>
          ) : (
            <span className={node.data.label}>{children}</span>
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
                className="my-6 rounded-lg border border-gold/50 bg-gold/15 p-5"
              >
                <RichTextField field={slice.primary.content} />
              </aside>
            );
          case "image":
            return (
              <section key={key} className="my-6 grid gap-4">
                {slice.items.map((item, itemIndex) => {
                  const image = item.image as prismic.ImageField | undefined;
                  const props = image ? zoomableProps(image) : null;
                  return props ? (
                    <ZoomableImage
                      key={itemIndex}
                      {...props}
                      className="rounded-lg ring-1 ring-ink/10"
                    />
                  ) : null;
                })}
              </section>
            );
          case "banner": {
            const image =
              (slice.primary.image as prismic.ImageField | undefined) ??
              (slice.items[0]?.image as prismic.ImageField | undefined);
            const props = image ? zoomableProps(image) : null;
            return props ? (
              <ZoomableImage
                key={key}
                {...props}
                priority
                className="my-6 rounded-lg ring-1 ring-ink/10"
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
                  className="aspect-video w-full rounded-lg border border-ink/10 bg-paper"
                  loading="lazy"
                />
              </section>
            ) : null;
          }
          case "meta_information":
          case "raw_text":
            // Metadata only / legacy, nothing to render.
            return null;
          default:
            return null;
        }
      })}
    </div>
  );
}
