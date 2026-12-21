// Emoji reactions shared by project and note pages. `key` is what gets
// stored in Firestore (`reactions/{pageKey}.counts`), so it stays stable
// even if the emoji or label changes later.
export interface Reaction {
  key: string;
  label: string;
  /** Local Twemoji SVG in `public/reactions`. */
  image: string;
}

export const REACTIONS: Reaction[] = [
  { key: "upvote", label: "Upvote", image: "/reactions/upvote.svg" },
  { key: "funny", label: "Funny", image: "/reactions/funny.svg" },
  { key: "love", label: "Love", image: "/reactions/love.svg" },
  { key: "surprised", label: "Surprised", image: "/reactions/surprised.svg" },
  { key: "angry", label: "Angry", image: "/reactions/angry.svg" },
  { key: "sad", label: "Sad", image: "/reactions/sad.svg" },
];

/** Firestore doc id for a page's reaction counts. */
export function reactionPageKey(
  kind: "project" | "note",
  slug: string,
): string {
  return `${kind}-${slug}`;
}
