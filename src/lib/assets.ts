/**
 * A few legacy asset URLs in Firestore point at the apex host
 * (https://iamsainikhil.com/assets/...) from when the Angular build
 * was served there — a small number of skill icons still do. The
 * files live on in the archived GitHub Pages repo, so rewrite that
 * host to the archive host to keep the icons loading after cutover.
 */
export function toArchiveAssetUrl(url: string): string {
  return url.replace(
    "https://iamsainikhil.com/assets/",
    "https://iamsainikhil.github.io/assets/",
  );
}

/** "https://.../front-end/react.svg" -> "React" (display label for skill icons). */
export function skillLabelFromUrl(url: string): string {
  try {
    const file = url.split("?")[0].split("/").pop() ?? "";
    const stem = file.replace(/\.(svg|png|jpg|jpeg|webp|gif)$/i, "");
    return stem
      .split(/[-_]+/)
      .filter(Boolean)
      .map((part) =>
        part === part.toUpperCase() && part.length <= 4
          ? part
          : part.charAt(0).toUpperCase() + part.slice(1),
      )
      .join(" ");
  } catch {
    return "";
  }
}
