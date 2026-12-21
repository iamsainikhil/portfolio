import { Avatar, Style } from "@dicebear/core";
import avataaarsNeutralDefinition from "@dicebear/styles/avataaars-neutral.json";
import botttsDefinition from "@dicebear/styles/bottts.json";
import notionistsDefinition from "@dicebear/styles/notionists.json";
import pixelArtDefinition from "@dicebear/styles/pixel-art.json";
import thumbsDefinition from "@dicebear/styles/thumbs.json";

const STYLE_DEFINITIONS = {
  notionists: notionistsDefinition,
  "avataaars-neutral": avataaarsNeutralDefinition,
  thumbs: thumbsDefinition,
  bottts: botttsDefinition,
  "pixel-art": pixelArtDefinition,
};

export type AvatarStyleKey = keyof typeof STYLE_DEFINITIONS;

export const AVATAR_STYLES: Record<AvatarStyleKey, { label: string }> = {
  notionists: { label: "Notionists" },
  "avataaars-neutral": { label: "Avataaars" },
  thumbs: { label: "Thumbs" },
  bottts: { label: "Bottts" },
  "pixel-art": { label: "Pixel" },
};

export const AVATAR_STYLE_KEYS = Object.keys(
  AVATAR_STYLES,
) as AvatarStyleKey[];

export function isAvatarStyleKey(value: unknown): value is AvatarStyleKey {
  return typeof value === "string" && value in AVATAR_STYLES;
}

// Styles are parsed lazily: each one validates a large JSON definition,
// and most pages only render a handful.
const styleCache = new Map<AvatarStyleKey, Style<unknown>>();

function styleFor(key: AvatarStyleKey): Style<unknown> {
  const cached = styleCache.get(key);
  if (cached) return cached;
  const style = new Style(STYLE_DEFINITIONS[key]) as Style<unknown>;
  styleCache.set(key, style);
  return style;
}

// Palette pulled from the site tokens (DiceBear wants hex without #).
export const AVATAR_BACKGROUNDS = [
  "e8dfd0",
  "d8e4d8",
  "f0d9c9",
  "e9d9a8",
  "d9cbb8",
];

export type AvatarOptions = Record<string, string | number>;

/** Parse the stored `key=value&...` option string. Values come from
 * clients, so unknown shapes are dropped and lengths are capped. */
export function parseAvatarOptions(value?: string | null): AvatarOptions {
  if (!value) return {};
  const options: AvatarOptions = {};
  for (const [key, raw] of new URLSearchParams(value)) {
    if (!/^[a-zA-Z]{1,40}$/.test(key)) continue;
    if (/probability/i.test(key)) {
      const number = Number(raw);
      if (Number.isFinite(number)) {
        options[key] = Math.max(0, Math.min(100, Math.round(number)));
      }
    } else {
      options[key] = raw.slice(0, 40);
    }
  }
  return options;
}

export function serializeAvatarOptions(options: AvatarOptions): string {
  return new URLSearchParams(
    Object.entries(options).map(([key, value]) => [key, String(value)]),
  ).toString();
}

/** Deterministic avatar data URI. The seed can be user input, so keep
 * only letters, numbers, spaces, hyphens, and apostrophes. */
export function avatarDataUri(
  styleKey: AvatarStyleKey,
  seed: string,
  optionsString = "",
): string {
  const safeSeed = seed.replace(/[^\p{L}\p{N}\s'-]/gu, "").trim() || "?";
  // DiceBear expects arrays for list options, numbers for probabilities.
  const custom: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(
    parseAvatarOptions(optionsString),
  )) {
    custom[key] = typeof value === "number" ? value : [value];
  }
  return new Avatar(styleFor(styleKey), {
    seed: safeSeed,
    backgroundColor: AVATAR_BACKGROUNDS,
    ...custom,
  }).toDataUri();
}

// The site owner's avatar, matching the DiceBear playground config
// exactly (the playground seed carries eight trailing spaces).
const OWNER_NAME = "sai nikhil";
const OWNER_SEED = `Sai.${" ".repeat(8)}`;

function isOwner(name?: string): boolean {
  return (name ?? "").trim().toLowerCase() === OWNER_NAME;
}

function ownerAvatar(): string {
  return new Avatar(styleFor("notionists"), {
    seed: OWNER_SEED,
    backgroundColor: ["e2f5e9"],
    eyesVariant: ["variant03", "variant04", "variant05"],
    gestureVariant: ["hand", "waveLongArm", "waveLongArms", "okLongArm", "ok"],
    gestureProbability: 100,
    borderRadius: 50,
    // Pinned so the output matches the playground URL exactly.
    mouthVariant: ["variant14"],
  }).toDataUri();
}

// Stable per-seed style choice for comments whose stored style is
// missing or no longer offered, so old comments keep a varied look.
function fallbackStyle(seed: string): AvatarStyleKey {
  let hash = 0;
  for (const char of seed) {
    hash = (hash * 31 + (char.codePointAt(0) ?? 0)) >>> 0;
  }
  return AVATAR_STYLE_KEYS[hash % AVATAR_STYLE_KEYS.length];
}

/** Avatar for a stored comment. Legacy docs (no style) and docs that
 * reference a removed style get a deterministic style from the seed. */
export function commentAvatar(comment: {
  name?: string;
  avatarStyle?: string;
  avatarSeed?: string;
  avatarOptions?: string;
}): string {
  if (isOwner(comment.name)) return ownerAvatar();
  const seed = comment.avatarSeed || comment.name || "";
  const styleKey = isAvatarStyleKey(comment.avatarStyle)
    ? comment.avatarStyle
    : fallbackStyle(seed);
  return avatarDataUri(styleKey, seed, comment.avatarOptions);
}
