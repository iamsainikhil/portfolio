export type AvatarOptions = Record<string, string | number>;

/**
 * Parse the stored `key=value&...` option string. Values come from
 * clients, so unknown shapes are dropped and lengths are capped.
 * Kept free of DiceBear imports so client components can use it
 * without pulling the style definitions into the page bundle.
 */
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
