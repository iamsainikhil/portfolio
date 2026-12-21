"use client";

import { useMemo, useRef } from "react";
import { Pencil, X } from "lucide-react";
import {
  AVATAR_BACKGROUNDS,
  AVATAR_STYLE_KEYS,
  AVATAR_STYLES,
  avatarDataUri,
  serializeAvatarOptions,
  type AvatarOptions,
  type AvatarStyleKey,
} from "@/lib/avatar";
import { cn } from "@/lib/utils";

const LOOK_SEEDS = Array.from({ length: 15 }, (_, index) => `look-${index}`);

// Avatar button beside the comment form; opens a compact customizer
// dialog modeled on the DiceBear playground's simple mode.
export function AvatarPicker({
  styleKey,
  seed,
  name,
  options,
  onStyleChange,
  onSeedChange,
  onOptionChange,
}: {
  styleKey: AvatarStyleKey;
  seed: string | null;
  name: string;
  options: AvatarOptions;
  onStyleChange: (key: AvatarStyleKey) => void;
  onSeedChange: (seed: string) => void;
  onOptionChange: (key: string, value: string | null) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const optionsString = serializeAvatarOptions(options);
  const preview = avatarDataUri(styleKey, seed || name || "You", optionsString);
  const background =
    typeof options.backgroundColor === "string"
      ? options.backgroundColor
      : "";
  // Look gallery: one deterministic variant per seed for the style.
  const looks = useMemo(
    () =>
      LOOK_SEEDS.map((lookSeed) => {
        const look = `${styleKey}-${lookSeed}`;
        return { seed: look, src: avatarDataUri(styleKey, look, optionsString) };
      }),
    [styleKey, optionsString],
  );

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-haspopup="dialog"
        aria-label="Customize avatar"
        title="Customize avatar"
        className="group relative size-11 shrink-0 ring-offset-2 ring-offset-cream transition hover:ring-2 hover:ring-terracotta/40"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={preview}
          alt=""
          width={44}
          height={44}
          className="size-11 rounded-full"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-terracotta text-bone dark:text-[#140c0a]"
        >
          <Pencil className="size-2.5" />
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="avatar-dialog-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-[2rem] border border-ink/10 bg-cream p-0 text-ink shadow-2xl backdrop:bg-ink/50 backdrop:backdrop-blur-sm"
      >
        <div className="flex max-h-[85vh] flex-col">
          <div className="flex items-center justify-between border-b border-ink/10 px-6 py-4">
            <h2
              id="avatar-dialog-title"
              className="font-display text-xl font-bold"
            >
              Customize avatar
            </h2>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close avatar customizer"
              className="flex size-8 items-center justify-center rounded-full border border-ink/15 text-muted-foreground transition hover:border-terracotta/40 hover:text-terracotta"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <div className="overflow-y-auto px-6 py-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={preview}
              alt=""
              width={96}
              height={96}
              className="mx-auto size-24 rounded-full shadow-sm"
            />

            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {AVATAR_STYLE_KEYS.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => onStyleChange(key)}
                  aria-pressed={styleKey === key}
                  className={cn(
                    "rounded-full border px-3 py-1 text-xs transition",
                    styleKey === key
                      ? "border-terracotta/40 bg-terracotta/10 text-terracotta"
                      : "border-ink/15 bg-cream text-muted-foreground hover:border-terracotta/40 hover:text-terracotta",
                  )}
                >
                  {AVATAR_STYLES[key].label}
                </button>
              ))}
            </div>

            <div className="mt-6">
              <div className="text-xs font-semibold text-ink">Look</div>
              <div className="mt-2.5 grid grid-cols-5 gap-2">
                {looks.map((look) => (
                  <button
                    key={look.seed}
                    type="button"
                    onClick={() => onSeedChange(look.seed)}
                    aria-pressed={seed === look.seed}
                    aria-label={`Look ${look.seed}`}
                    className={cn(
                      "aspect-square overflow-hidden rounded-xl border transition",
                      seed === look.seed
                        ? "border-terracotta ring-2 ring-terracotta"
                        : "border-ink/10 hover:border-terracotta/40",
                    )}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={look.src}
                      alt=""
                      width={64}
                      height={64}
                      className="size-full"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <div className="text-xs font-semibold text-ink">Background</div>
              <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onOptionChange("backgroundColor", null)}
                  aria-pressed={!background}
                  className={cn(
                    "rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase transition",
                    !background
                      ? "border-terracotta text-terracotta"
                      : "border-ink/15 text-muted-foreground hover:border-terracotta/40",
                  )}
                >
                  auto
                </button>
                {AVATAR_BACKGROUNDS.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => onOptionChange("backgroundColor", color)}
                    aria-pressed={background === color}
                    aria-label={`Background: ${color}`}
                    title={color}
                    className={cn(
                      "size-5 rounded-full border border-black/10 transition",
                      background === color
                        ? "ring-2 ring-terracotta ring-offset-1 ring-offset-cream"
                        : "hover:scale-110",
                    )}
                    style={{ backgroundColor: `#${color}` }}
                  />
                ))}
                <label
                  title="Custom color"
                  className="relative flex size-5 cursor-pointer items-center justify-center rounded-full border border-dashed border-ink/30 text-[10px] leading-none text-muted-foreground transition hover:border-terracotta hover:text-terracotta"
                >
                  +
                  <input
                    type="color"
                    aria-label="Custom background color"
                    value={background ? `#${background}` : "#e8dfd0"}
                    onChange={(event) =>
                      onOptionChange(
                        "backgroundColor",
                        event.target.value.replace("#", ""),
                      )
                    }
                    className="absolute inset-0 cursor-pointer opacity-0"
                  />
                </label>
              </div>
            </div>

          </div>
        </div>
      </dialog>
    </>
  );
}
