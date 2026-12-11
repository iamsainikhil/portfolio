import {
  ArrowUpRight,
  Camera,
  CodeXml,
  Dumbbell,
  Gamepad2,
  HardDrive,
  Music,
  PawPrint,
  ShieldCheck,
  Trophy,
  Wifi,
  type LucideIcon,
} from "lucide-react";

interface TinkerItem {
  label: string;
  slug?: string;
  icon?: LucideIcon;
  href?: string;
  /** Custom-cursor pill label for linked items (e.g. "Listen", "Visit"). */
  cursor?: string;
  /** Literal emoji domain: render the label as-is oversized, no icon. */
  emoji?: boolean;
}

/**
 * Off-the-clock marquee for the About page, built from Sai's own
 * interests (web development, AI, IoT, network security, home
 * automation, photography, outdoor games, music). Pure CSS
 * animation (globals.css `.animate-marquee`), pause on hover,
 * disabled under reduced-motion. The list is duplicated for the
 * loop seam; the second copy is aria-hidden.
 */
/**
 * Every item is a gerund-led activity phrase, matching the site's
 * voice ("ship · learn · repeat", "tinkerer at heart"): Automating,
 * Tinkering, Running, Archiving, Making, Shooting, Playing, Building,
 * Securing, Gaming, Wiring, Coding (plus the plain "Animal lover"
 * trait line). The other exception is the literal emoji domain,
 * shown as-is.
 */
const ITEMS: TinkerItem[] = [
  { label: "Automating home with Home Assistant", slug: "homeassistant" },
  { label: "Tinkering on Raspberry Pi", slug: "raspberrypi" },
  { label: "Running local AI models", slug: "ollama" },
  { label: "Archiving films & photos on a NAS", icon: HardDrive },
  {
    label: "Making beats in GarageBand",
    icon: Music,
    href: "https://soundcloud.com/iamsainikhil",
    cursor: "Listen",
  },
  { label: "Shooting photos", icon: Camera },
  { label: "Playing cricket, volleyball & badminton", icon: Trophy },
  { label: "Fitness freak", icon: Dumbbell },
  { label: "Building AI agents with n8n", slug: "n8n" },
  { label: "Securing the home network", icon: ShieldCheck },
  { label: "Gaming on PC & PS4", icon: Gamepad2 },
  { label: "Wiring up IoT gadgets", icon: Wifi },
  { label: "Animal lover", icon: PawPrint },
  {
    label: "😎💻🎮🎸🐼.y.at",
    emoji: true,
    href: "https://😎💻🎮🎸🐼.y.at",
    cursor: "Visit",
  },
  { label: "Coding, always", icon: CodeXml },
];

function ItemContent({ item }: { item: TinkerItem }) {
  const Icon = item.icon;
  return (
    <>
      {/* Uniform 20px icon box: every glyph (Lucide stroke icon or
          brand logo) is centred at 18px inside it, so icons and text
          share one optical baseline. Brand logos render as terracotta
          silhouettes via CSS mask, matching the Lucide set instead of
          a clash of brand colours at mismatched heights. */}
      {item.slug || Icon ? (
        <span
          aria-hidden="true"
          className="flex h-5 w-5 shrink-0 items-center justify-center"
        >
          {item.slug ? (
            <span
              className="block h-[18px] w-[18px] bg-terracotta/90"
              style={{
                WebkitMaskImage: `url(https://cdn.simpleicons.org/${item.slug})`,
                maskImage: `url(https://cdn.simpleicons.org/${item.slug})`,
                WebkitMaskSize: "contain",
                maskSize: "contain",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskPosition: "center",
                maskPosition: "center",
              }}
            />
          ) : Icon ? (
            <Icon className="size-[18px] text-terracotta" aria-hidden="true" />
          ) : null}
        </span>
      ) : null}
      <span
        className={
          item.emoji
            ? "text-lg leading-none tracking-normal normal-case"
            : "leading-none"
        }
      >
        {item.label}
      </span>
      {item.href ? (
        <ArrowUpRight
          className="size-3.5 shrink-0 self-center opacity-60"
          aria-hidden="true"
        />
      ) : null}
    </>
  );
}

export function TinkerStrip() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <section
      aria-label="Off the clock: home lab, music, games, and tinkering"
      className="marquee-hover relative overflow-hidden border-b border-ink/10 bg-paper py-6"
    >
      <h2 className="sr-only">Off the clock</h2>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-paper to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-paper to-transparent"
      />
      <div className="animate-marquee flex w-max items-center gap-10 pr-10">
        {doubled.map((item, index) => {
          const isDuplicate = index >= ITEMS.length;
          const className =
            "flex items-center gap-2.5 whitespace-nowrap font-mono text-xs uppercase tracking-[.18em] text-moss";
          return item.href ? (
            <a
              key={`${item.label}-${index}`}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-hidden={isDuplicate || undefined}
              tabIndex={isDuplicate ? -1 : undefined}
              data-cursor={item.cursor || undefined}
              className={`${className} transition-colors hover:text-terracotta hover:underline hover:underline-offset-4`}
            >
              <ItemContent item={item} />
            </a>
          ) : (
            <span
              key={`${item.label}-${index}`}
              aria-hidden={isDuplicate || undefined}
              className={className}
            >
              <ItemContent item={item} />
            </span>
          );
        })}
      </div>
    </section>
  );
}
