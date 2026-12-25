"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Pencil, RefreshCw, User, X } from "lucide-react";
import { serializeAvatarOptions } from "@/lib/avatar-options";
import type { AvatarOptions } from "@/lib/avatar-options";
import type { AvatarStyleKey } from "@/lib/avatar";
import { cn } from "@/lib/utils";

type DiceBearModule = typeof import("@/lib/avatar");

const LOOK_SEEDS = Array.from({ length: 15 }, (_, index) => `look-${index}`);

interface PickerProps {
  styleKey: AvatarStyleKey;
  seed: string | null;
  name: string;
  options: AvatarOptions;
  onStyleChange: (key: AvatarStyleKey) => void;
  onSeedChange: (seed: string) => void;
  onShuffle: () => void;
  onOptionChange: (key: string, value: string | null) => void;
}

function ColorRow({
  label,
  palette,
  value,
  onSelect,
}: {
  label: string;
  palette: string[];
  value: string;
  onSelect: (value: string | null) => void;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="w-24 shrink-0 pt-1 text-xs text-muted-foreground">
        {label}
      </span>
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => onSelect(null)}
          aria-pressed={!value}
          className={cn(
            "rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase transition",
            !value
              ? "border-terracotta text-terracotta"
              : "border-ink/15 text-muted-foreground hover:border-terracotta/40",
          )}
        >
          auto
        </button>
        {palette.map((color) => (
          <button
            key={color}
            type="button"
            onClick={() => onSelect(color)}
            aria-pressed={value === color}
            aria-label={`${label}: ${color}`}
            title={color}
            className={cn(
              "size-5 rounded-full border border-black/10 transition",
              value === color
                ? "ring-2 ring-terracotta ring-offset-1 ring-offset-cream"
                : "hover:scale-110",
            )}
            style={{ backgroundColor: `#${color}` }}
          />
        ))}
        <label
          title={`Custom ${label.toLowerCase()} color`}
          className="relative flex size-5 cursor-pointer items-center justify-center rounded-full border border-dashed border-ink/30 text-[10px] leading-none text-muted-foreground transition hover:border-terracotta hover:text-terracotta"
        >
          +
          <input
            type="color"
            aria-label={`Custom ${label.toLowerCase()} color`}
            value={value ? `#${value}` : "#e8dfd0"}
            onChange={(event) =>
              onSelect(event.target.value.replace("#", ""))
            }
            className="absolute inset-0 cursor-pointer opacity-0"
          />
        </label>
      </div>
    </div>
  );
}

function CreditLink({
  href,
  children,
}: {
  href?: string;
  children: ReactNode;
}) {
  if (!href) return <>{children}</>;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="cursor-pointer underline underline-offset-2 transition hover:text-terracotta"
    >
      {children}
    </a>
  );
}

// The dialog proper. Only rendered once the DiceBear module has been
// lazily loaded, so its style definitions stay out of the page bundle.
function AvatarDialog({
  mod,
  openSignal,
  styleKey,
  seed,
  name,
  options,
  onStyleChange,
  onSeedChange,
  onShuffle,
  onOptionChange,
}: PickerProps & { mod: DiceBearModule; openSignal: number }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [openFields, setOpenFields] = useState<ReadonlySet<string>>(
    new Set(),
  );
  const optionsString = serializeAvatarOptions(options);
  const previewSeed = seed || name || "You";
  const preview = mod.avatarDataUri(styleKey, previewSeed, optionsString);
  const background =
    typeof options.backgroundColor === "string"
      ? options.backgroundColor
      : "";
  const animationNames = useMemo(
    () => mod.avatarAnimationNames(styleKey),
    [mod, styleKey],
  );
  // Animated styles play by default; the stored switch wins when set.
  const animateOn = options.animation !== "false";
  const variantFields = useMemo(
    () => mod.avatarVariantFields(styleKey),
    [mod, styleKey],
  );
  const colorFields = useMemo(
    () => mod.avatarColorFields(styleKey),
    [mod, styleKey],
  );
  const attribution = mod.avatarAttribution(styleKey);
  // Thumbnails are static even for animated styles: they are small,
  // numerous, and the main preview already shows the motion.
  const thumbOptionsString = serializeAvatarOptions(
    animationNames.length ? { ...options, animation: "false" } : options,
  );
  // Look gallery: one deterministic variant per seed for the style.
  // Initial Face tiles composite the name with the look seed, matching
  // the effective seed the form passes in, so tiles show your letter.
  const looks = useMemo(
    () =>
      LOOK_SEEDS.map((lookSeed) => {
        const look = `${styleKey}-${lookSeed}`;
        const srcSeed =
          styleKey === "initial-face"
            ? `${name.trim() || "You"}-${look}`
            : look;
        return {
          seed: look,
          srcSeed,
          src: mod.avatarDataUri(styleKey, srcSeed, thumbOptionsString),
        };
      }),
    [mod, styleKey, thumbOptionsString, name],
  );

  useEffect(() => {
    if (openSignal > 0) dialogRef.current?.showModal();
  }, [openSignal]);

  const toggleField = (key: string, open: boolean) =>
    setOpenFields((current) => {
      const next = new Set(current);
      if (open) next.add(key);
      else next.delete(key);
      return next;
    });

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="avatar-dialog-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-3xl rounded-lg border border-ink/10 bg-cream p-0 text-ink shadow-2xl backdrop:bg-ink/50 backdrop:backdrop-blur-sm"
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
          <div className="grid gap-6 sm:grid-cols-[180px_1fr]">
            <div className="flex flex-col items-center gap-4 self-start sm:sticky sm:top-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={preview}
                alt=""
                width={128}
                height={128}
                className="size-32 rounded-full shadow-sm"
              />
              <button
                type="button"
                onClick={onShuffle}
                className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-cream px-3 py-1.5 text-xs text-muted-foreground transition hover:border-terracotta/40 hover:text-terracotta"
              >
                <RefreshCw className="size-3.5" aria-hidden="true" />
                Shuffle seed
              </button>
              {animationNames.length ? (
                <div className="flex w-full items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-ink">
                      Animate
                    </div>
                    <div className="mt-0.5 text-[11px] text-muted-foreground">
                      {animationNames.join(" · ")}
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={animateOn}
                    aria-label="Animate avatar"
                    onClick={() =>
                      onOptionChange(
                        "animation",
                        animateOn ? "false" : "true",
                      )
                    }
                    className={cn(
                      "relative h-6 w-11 shrink-0 rounded-full transition-colors",
                      animateOn ? "bg-terracotta" : "bg-ink/20",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute top-0.5 size-5 rounded-full bg-paper shadow transition-all",
                        animateOn ? "left-[22px]" : "left-0.5",
                      )}
                    />
                  </button>
                </div>
              ) : null}
            </div>

            <div>
              <div className="flex flex-wrap gap-2">
                {mod.AVATAR_STYLE_KEYS.map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      onStyleChange(key);
                      setOpenFields(new Set());
                    }}
                    aria-pressed={styleKey === key}
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs transition",
                      styleKey === key
                        ? "border-terracotta/40 bg-terracotta/10 text-terracotta"
                        : "border-ink/15 bg-cream text-muted-foreground hover:border-terracotta/40 hover:text-terracotta",
                    )}
                  >
                    {mod.AVATAR_STYLES[key].label}
                  </button>
                ))}
              </div>

              <div className="mt-6">
                <div className="text-xs font-semibold text-ink">Look</div>
                <div className="mt-2.5 grid grid-cols-5 gap-2">
                  {looks.map((look) => {
                    const pressed =
                      seed === look.seed || seed === look.srcSeed;
                    return (
                      <button
                        key={look.seed}
                        type="button"
                        onClick={() => onSeedChange(look.seed)}
                        aria-pressed={pressed}
                        aria-label={`Look ${look.seed}`}
                        className={cn(
                          "aspect-square overflow-hidden rounded-md border transition",
                          pressed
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
                    );
                  })}
                </div>
              </div>

              <div className="mt-6">
                <div className="text-xs font-semibold text-ink">
                  Background
                </div>
                <div className="mt-2.5">
                  <ColorRow
                    label="Background"
                    palette={mod.AVATAR_BACKGROUNDS}
                    value={background}
                    onSelect={(value) =>
                      onOptionChange("backgroundColor", value)
                    }
                  />
                </div>
              </div>

              {variantFields.length ? (
                <div className="mt-6">
                  <div className="text-xs font-semibold text-ink">
                    Features
                  </div>
                  <div className="mt-2.5 grid gap-2">
                    {variantFields.map((field) => {
                      const open = openFields.has(field.key);
                      const selected = options[field.key];
                      return (
                        <details
                          key={field.key}
                          onToggle={(event) =>
                            toggleField(
                              field.key,
                              (
                                event.currentTarget as HTMLDetailsElement
                              ).open,
                            )
                          }
                          className="rounded-lg border border-ink/15 bg-cream/60"
                        >
                          <summary className="flex cursor-pointer items-center justify-between px-4 py-2.5 text-xs font-medium text-ink">
                            <span>{field.label}</span>
                            <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                              {field.values.length} variants
                            </span>
                          </summary>
                          {open ? (
                            <div className="border-t border-ink/10 p-3">
                              <div className="flex flex-wrap gap-2">
                                <button
                                  type="button"
                                  onClick={() =>
                                    onOptionChange(field.key, null)
                                  }
                                  aria-pressed={selected === undefined}
                                  className={cn(
                                    "flex h-12 w-12 items-center justify-center rounded-md border font-mono text-[9px] uppercase transition",
                                    selected === undefined
                                      ? "border-terracotta text-terracotta"
                                      : "border-ink/15 text-muted-foreground hover:border-terracotta/40",
                                  )}
                                >
                                  auto
                                </button>
                                {field.values.map((variant) => {
                                  const pressed = selected === variant;
                                  const src = mod.avatarDataUri(
                                    styleKey,
                                    previewSeed,
                                    serializeAvatarOptions({
                                      ...options,
                                      [field.key]: variant,
                                      ...(animationNames.length
                                        ? { animation: "false" }
                                        : {}),
                                    }),
                                  );
                                  return (
                                    <button
                                      key={variant}
                                      type="button"
                                      onClick={() =>
                                        onOptionChange(field.key, variant)
                                      }
                                      aria-pressed={pressed}
                                      aria-label={`${field.label}: ${variant}`}
                                      title={variant}
                                      className={cn(
                                        "h-12 w-12 overflow-hidden rounded-md border transition",
                                        pressed
                                          ? "border-terracotta ring-2 ring-terracotta"
                                          : "border-ink/10 hover:border-terracotta/40",
                                      )}
                                    >
                                      {/* eslint-disable-next-line @next/next/no-img-element */}
                                      <img
                                        src={src}
                                        alt=""
                                        width={48}
                                        height={48}
                                        className="size-full"
                                      />
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          ) : null}
                        </details>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {colorFields.length ? (
                <div className="mt-6">
                  <div className="text-xs font-semibold text-ink">
                    Colors
                  </div>
                  <div className="mt-2.5 grid gap-3">
                    {colorFields.map((field) => (
                      <ColorRow
                        key={field.key}
                        label={field.label}
                        palette={field.palette}
                        value={
                          typeof options[field.key] === "string"
                            ? (options[field.key] as string)
                            : ""
                        }
                        onSelect={(value) =>
                          onOptionChange(field.key, value)
                        }
                      />
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <div className="border-t border-ink/10 px-6 py-3 text-xs leading-5 text-muted-foreground">
          <p>
            Avatars generated with{" "}
            <CreditLink href="https://www.dicebear.com">DiceBear</CreditLink>
            .{" "}
            {attribution.licenseText?.startsWith("Remix") ? "Remix of " : ""}
            {attribution.sourceName ? (
              <CreditLink href={attribution.sourceUrl}>
                &ldquo;{attribution.sourceName}&rdquo;
              </CreditLink>
            ) : null}
            {attribution.creatorName ? (
              <>
                {" by "}
                <CreditLink href={attribution.creatorUrl}>
                  {attribution.creatorName}
                </CreditLink>
              </>
            ) : null}
            {attribution.licenseName ? (
              <>
                {", licensed under "}
                <CreditLink href={attribution.licenseUrl}>
                  {attribution.licenseName}
                </CreditLink>
              </>
            ) : null}
            .
          </p>
        </div>
      </div>
    </dialog>
  );
}

// Avatar button beside the comment form. DiceBear loads lazily on
// first hover, focus, or click, so style definitions stay out of the
// initial page bundle; until then the button shows an initial letter.
export function AvatarPicker(props: PickerProps) {
  const [mod, setMod] = useState<DiceBearModule | null>(null);
  const [openSignal, setOpenSignal] = useState(0);
  const loadRef = useRef<Promise<DiceBearModule | null> | null>(null);

  const load = useCallback(() => {
    loadRef.current ??= import("@/lib/avatar")
      .then((loaded) => {
        setMod(loaded);
        return loaded;
      })
      .catch((error) => {
        console.warn("[avatar] lazy load failed:", error);
        loadRef.current = null;
        return null;
      });
    return loadRef.current;
  }, []);

  const preview = mod
    ? mod.avatarDataUri(
        props.styleKey,
        props.seed || props.name || "You",
        serializeAvatarOptions(props.options),
      )
    : null;

  return (
    <>
      <button
        type="button"
        onPointerEnter={() => void load()}
        onFocus={() => void load()}
        onClick={() =>
          void load().then((loaded) => {
            if (loaded) setOpenSignal((signal) => signal + 1);
          })
        }
        aria-haspopup="dialog"
        aria-label="Customize avatar"
        title="Customize avatar"
        className="group relative size-11 shrink-0 ring-offset-2 ring-offset-cream transition hover:ring-2 hover:ring-terracotta/40"
      >
        {preview ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={preview}
            alt=""
            width={44}
            height={44}
            className="size-11 rounded-full"
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex size-11 items-center justify-center rounded-full bg-moss/10 font-display text-base font-bold text-moss"
          >
            {props.name.trim().charAt(0) ? (
              props.name.trim().charAt(0).toUpperCase()
            ) : (
              <User className="size-5" />
            )}
          </span>
        )}
        <span
          aria-hidden="true"
          className="absolute -bottom-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-terracotta text-bone dark:text-[#140c0a]"
        >
          <Pencil className="size-2.5" />
        </span>
      </button>
      {mod ? <AvatarDialog mod={mod} openSignal={openSignal} {...props} /> : null}
    </>
  );
}
