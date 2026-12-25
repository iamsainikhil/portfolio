import { Avatar, OptionsDescriptor, Style } from "@dicebear/core";
import gaze3dDefinition from "@dicebear/styles/gaze-3d.json";
import initialFaceDefinition from "@dicebear/styles/initial-face.json";
import moodsDefinition from "@dicebear/styles/moods.json";
import notionistsDefinition from "@dicebear/styles/notionists.json";
import pixelArtDefinition from "@dicebear/styles/pixel-art.json";
import thumbsDefinition from "@dicebear/styles/thumbs.json";
import {
  parseAvatarOptions,
  type AvatarOptions,
} from "@/lib/avatar-options";

export {
  parseAvatarOptions,
  serializeAvatarOptions,
  type AvatarOptions,
} from "@/lib/avatar-options";

const STYLE_DEFINITIONS = {
  notionists: notionistsDefinition,
  thumbs: thumbsDefinition,
  "gaze-3d": gaze3dDefinition,
  "initial-face": initialFaceDefinition,
  moods: moodsDefinition,
  "pixel-art": pixelArtDefinition,
};

export type AvatarStyleKey = keyof typeof STYLE_DEFINITIONS;

export const AVATAR_STYLES: Record<AvatarStyleKey, { label: string }> = {
  notionists: { label: "Notionists" },
  thumbs: { label: "Thumbs" },
  "gaze-3d": { label: "Gaze 3D" },
  "initial-face": { label: "Initial Face" },
  moods: { label: "Moods" },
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

export interface AvatarAttribution {
  creatorName?: string;
  creatorUrl?: string;
  sourceName?: string;
  sourceUrl?: string;
  licenseName?: string;
  licenseUrl?: string;
  licenseText?: string;
}

/** Credit data for a style, straight from its definition `meta` block
 * (creator, source work, license). This is the same attribution data
 * the DiceBear site and playground show for each style page, so the
 * picker dialog can credit the artist and license of the selected
 * style without hardcoding per-style strings. */
export function avatarAttribution(key: AvatarStyleKey): AvatarAttribution {
  const meta = styleFor(key).meta();
  const creator = meta.creator();
  const source = meta.source();
  const license = meta.license();
  return {
    creatorName: creator.name(),
    creatorUrl: creator.url(),
    sourceName: source.name(),
    sourceUrl: source.url(),
    licenseName: license.name(),
    licenseUrl: license.url(),
    licenseText: license.text(),
  };
}

/** Named animation moves a style offers (empty when it is static). */
export function avatarAnimationNames(key: AvatarStyleKey): string[] {
  return [...styleFor(key).animationNames()];
}

function optionLabel(key: string): string {
  const spaced = key.replace(/([A-Z])/g, " $1").toLowerCase().trim();
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

export interface AvatarVariantField {
  key: string;
  label: string;
  values: string[];
}

/** Per-feature variant choices for a style (eyes, hair, mouth, ...),
 * excluding global enums. Drives the playground-style pickers. */
export function avatarVariantFields(
  key: AvatarStyleKey,
): AvatarVariantField[] {
  const descriptor = new OptionsDescriptor(styleFor(key)).toJSON();
  const fields: AvatarVariantField[] = [];
  for (const [fieldKey, field] of Object.entries(descriptor)) {
    if (field.type !== "enum" || !field.list) continue;
    if (/^(flip|tags)$/.test(fieldKey) || /Color(Fill|Order)$/.test(fieldKey)) {
      continue;
    }
    fields.push({
      key: fieldKey,
      label: optionLabel(fieldKey),
      values: [...field.values],
    });
  }
  return fields;
}

export interface AvatarColorField {
  key: string;
  label: string;
  /** Hex values without #, in definition order. */
  palette: string[];
}

/** Color choices for a style other than background (handled separately
 * with the site palette). */
export function avatarColorFields(key: AvatarStyleKey): AvatarColorField[] {
  const style = styleFor(key);
  const descriptor = new OptionsDescriptor(style).toJSON();
  const colors = style.colors();
  const fields: AvatarColorField[] = [];
  for (const fieldKey of Object.keys(descriptor)) {
    if (!/Color$/.test(fieldKey) || fieldKey === "backgroundColor") continue;
    const base = fieldKey.slice(0, -"Color".length).toLowerCase();
    const palette: string[] = [];
    for (const [colorName, color] of colors) {
      if (colorName.toLowerCase() === base) {
        palette.push(
          ...color.values().map((value) => value.replace(/^#/, "")),
        );
      }
    }
    fields.push({ key: fieldKey, label: optionLabel(fieldKey), palette });
  }
  return fields;
}

// Palette pulled from the site tokens (DiceBear wants hex without #).
export const AVATAR_BACKGROUNDS = [
  "e8dfd0",
  "d8e4d8",
  "f0d9c9",
  "e9d9a8",
  "d9cbb8",
];

/** Deterministic avatar data URI. The seed can be user input, so keep
 * only letters, numbers, spaces, hyphens, and apostrophes. */
export function avatarDataUri(
  styleKey: AvatarStyleKey,
  seed: string,
  optionsString = "",
): string {
  const safeSeed = seed.replace(/[^\p{L}\p{N}\s'-]/gu, "").trim() || "?";
  const style = styleFor(styleKey);
  // DiceBear expects arrays for list options, numbers for probabilities,
  // and real booleans for animation switches. Stored list values are
  // comma-separated (`eyesVariant=happy,round,tall`), so split them.
  const custom: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(
    parseAvatarOptions(optionsString),
  )) {
    if (/animation$/i.test(key) && (value === "true" || value === "false")) {
      custom[key] = value === "true";
    } else if (typeof value === "number") {
      custom[key] = value;
    } else {
      custom[key] = value
        .split(",")
        .map((part) => part.trim())
        .filter(Boolean);
    }
  }
  // Animated styles play by default; an explicit stored `animation`
  // option (from the picker toggle) always wins.
  if (style.hasAnimations() && !("animation" in custom)) {
    custom.animation = true;
  }
  try {
    return new Avatar(style, {
      seed: safeSeed,
      backgroundColor: AVATAR_BACKGROUNDS,
      ...custom,
    }).toDataUri();
  } catch (error) {
    // A hand-edited or outdated options string must never break the
    // page: fall back to the plain seed rendering.
    console.warn("[avatar] invalid options, falling back:", error);
    return new Avatar(style, {
      seed: safeSeed,
      backgroundColor: AVATAR_BACKGROUNDS,
    }).toDataUri();
  }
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
// A fixed subset (not every offered style), so adding styles never
// reshuffles legacy avatars.
const FALLBACK_STYLE_KEYS: AvatarStyleKey[] = [
  "notionists",
  "thumbs",
  "pixel-art",
];

function fallbackStyle(seed: string): AvatarStyleKey {
  let hash = 0;
  for (const char of seed) {
    hash = (hash * 31 + (char.codePointAt(0) ?? 0)) >>> 0;
  }
  return FALLBACK_STYLE_KEYS[hash % FALLBACK_STYLE_KEYS.length];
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
