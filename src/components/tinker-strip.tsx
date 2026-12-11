import {
  ArrowUpRight,
  Camera,
  CodeXml,
  Gamepad2,
  HardDrive,
  Laugh,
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
}

/**
 * Off-the-clock marquee for the About page, built from Sai's own
 * interests (web development, AI, IoT, network security, home
 * automation, photography, outdoor games, music). Pure CSS
 * animation (globals.css `.animate-marquee`), pause on hover,
 * disabled under reduced-motion. The list is duplicated for the
 * loop seam; the second copy is aria-hidden.
 */
const ITEMS: TinkerItem[] = [
  { label: "Home Assistant automations", slug: "homeassistant" },
  { label: "Raspberry Pi tinkering", slug: "raspberrypi" },
  { label: "Local AI models", slug: "ollama" },
  { label: "NAS movie & photo library", icon: HardDrive },
  {
    label: "GarageBand beats on SoundCloud",
    icon: Music,
    href: "https://soundcloud.com/iamsainikhil",
  },
  { label: "Photography", icon: Camera },
  { label: "Cricket, volleyball & badminton", icon: Trophy },
  { label: "AI agents & n8n", slug: "n8n" },
  { label: "Network security", icon: ShieldCheck },
  { label: "PC & PS4 gaming", icon: Gamepad2 },
  { label: "IoT tinkering", icon: Wifi },
  { label: "Animal lover", icon: PawPrint },
  { label: "Emoji-domain collector", icon: Laugh },
  { label: "Coding, always", icon: CodeXml },
];

function ItemContent({ item }: { item: TinkerItem }) {
  const Icon = item.icon;
  return (
    <>
      {item.slug ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`https://cdn.simpleicons.org/${item.slug}`}
          alt=""
          width={20}
          height={20}
          loading="lazy"
          className="h-5 w-5 shrink-0"
        />
      ) : Icon ? (
        <Icon className="size-5 shrink-0 text-terracotta" aria-hidden="true" />
      ) : null}
      {item.label}
      {item.href ? (
        <ArrowUpRight className="size-3.5 opacity-60" aria-hidden="true" />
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
              className={`${className} transition-colors hover:text-terracotta`}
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
