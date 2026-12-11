import {
  CodeXml,
  Film,
  HardDrive,
  Home,
  Images,
  Wifi,
  type LucideIcon,
} from "lucide-react";

interface TinkerItem {
  label: string;
  slug?: string;
  icon?: LucideIcon;
}

/**
 * Off-the-clock tinkering marquee for the About page: an infinite,
 * pause-on-hover strip of smart-home / homelab interests. Pure CSS
 * animation (globals.css `.animate-marquee`), disabled under
 * prefers-reduced-motion. The list is duplicated for the loop seam;
 * the second copy is aria-hidden.
 */
const ITEMS: TinkerItem[] = [
  { label: "Home Assistant", slug: "homeassistant" },
  { label: "Raspberry Pi", slug: "raspberrypi" },
  { label: "Local AI models", slug: "ollama" },
  { label: "Smart home automations", icon: Home },
  { label: "NAS movie & photo library", icon: HardDrive },
  { label: "IoT tinkering", icon: Wifi },
  { label: "AI agents & n8n", slug: "n8n" },
  { label: "Photos worth keeping", icon: Images },
  { label: "Films worth rewatching", icon: Film },
  { label: "Coding, always", icon: CodeXml },
];

export function TinkerStrip() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <section
      aria-label="Off the clock: home lab and tinkering"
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
          const Icon = item.icon;
          return (
            <span
              key={`${item.label}-${index}`}
              aria-hidden={index >= ITEMS.length}
              className="flex items-center gap-2.5 whitespace-nowrap font-mono text-xs uppercase tracking-[.18em] text-moss"
            >
              {item.slug ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={`https://cdn.simpleicons.org/${item.slug}`}
                  alt=""
                  width={20}
                  height={20}
                  loading="lazy"
                  className="h-5 w-5"
                />
              ) : Icon ? (
                <Icon className="size-5 text-terracotta" aria-hidden="true" />
              ) : null}
              {item.label}
            </span>
          );
        })}
      </div>
    </section>
  );
}
