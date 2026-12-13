"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Bot,
  Camera,
  CodeXml,
  Cpu,
  Dumbbell,
  Gamepad2,
  HardDrive,
  Home,
  Music,
  PawPrint,
  Plane,
  ShieldCheck,
  Trophy,
  Wifi,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Interactive workbench card (About story section): filterable
// tinkering grid with spotlight drawer. (The Spec→Ship cycler now
// lives on Home in build-loop.tsx.) Token colours flip with theme.

// Tinker inventory
type TinkerCategory = "homelab" | "ai" | "life";

interface TinkerItem {
  id: string;
  label: string;
  shortLabel: string;
  category: TinkerCategory;
  icon?: LucideIcon;
  emoji?: string;
  tag: string;
  href?: string;
  cta?: string;
  note: string;
}

const TINKER_ITEMS: TinkerItem[] = [
  {
    id: "n8n",
    label: "Building AI agent workflows with n8n",
    shortLabel: "AI agents",
    category: "ai",
    icon: Workflow,
    tag: "Agents",
    note: "Connecting webhooks, LLMs, and personal tools into autonomous background workflows.",
  },
  {
    id: "homeassistant",
    label: "Automating home with Home Assistant",
    shortLabel: "Smart Home",
    category: "homelab",
    icon: Home,
    tag: "Automation",
    note: "Presence routines, lighting scenes, energy tracking, and local-first triggers.",
  },
  {
    id: "raspberrypi",
    label: "Tinkering on Raspberry Pi",
    shortLabel: "Raspberry Pi",
    category: "homelab",
    icon: Cpu,
    tag: "Hardware",
    note: "Always-on Linux nodes for DNS sinkholes, sensor bridges, and quick experiments.",
  },
  {
    id: "ollama",
    label: "Running local AI models",
    shortLabel: "Local AI models",
    category: "ai",
    icon: Bot,
    tag: "Local LLM",
    note: "Testing open-weight models locally for private coding helpers and fast prompts.",
  },
  {
    id: "ugreen-nas",
    label: "Tinkering on UGREEN NAS with Pi-hole, Immich, Plex, and Tailscale",
    shortLabel: "NAS",
    category: "homelab",
    icon: HardDrive,
    tag: "Self-Hosted",
    note: "Private photo library on Immich, media on Plex, Pi-hole DNS, and Tailscale mesh VPN.",
  },
  {
    id: "network-security",
    label: "Securing the home network",
    shortLabel: "Network Security",
    category: "homelab",
    icon: ShieldCheck,
    tag: "Zero-Trust",
    note: "VLAN segmentation, encrypted Tailscale tunnels, firewall rules, and DNS filtering.",
  },
  {
    id: "iot",
    label: "Wiring up IoT gadgets",
    shortLabel: "IoT",
    category: "homelab",
    icon: Wifi,
    tag: "Sensors",
    note: "Thread motion sensors and smart gadgets that play nicely with Google Home, Alexa, Apple HomeKit, and Home Assistant.",
  },
  {
    id: "coding",
    label: "Coding, always",
    shortLabel: "Coding",
    category: "ai",
    icon: CodeXml,
    tag: "Craft",
    note: "Side tools, CLI shortcuts, and weekend prototypes built purely out of curiosity.",
  },
  {
    id: "garageband",
    label: "Making beats in GarageBand",
    shortLabel: "Music",
    category: "life",
    icon: Music,
    tag: "SoundCloud",
    href: "https://soundcloud.com/iamsainikhil",
    cta: "Listen",
    note: "Layering synth loops, drum patterns, and late-night instrumental tracks.",
  },
  {
    id: "photography",
    label: "Shooting photos",
    shortLabel: "Photography",
    category: "life",
    icon: Camera,
    tag: "Visuals",
    note: "Chasing natural light, street geometry, and candid moments while traveling.",
  },
  {
    id: "travel",
    label: "Traveling whenever I can",
    shortLabel: "Travel",
    category: "life",
    icon: Plane,
    tag: "Explore",
    note: "New cities, local food spots, and stepping away from screens to reset perspective.",
  },
  {
    id: "sports",
    label: "Playing cricket, volleyball & badminton",
    shortLabel: "Sports",
    category: "life",
    icon: Trophy,
    tag: "Courts & Pitch",
    note: "Competitive rallies, weekend matches, and fast-paced team sports.",
  },
  {
    id: "fitness",
    label: "Fitness fanatic",
    shortLabel: "Fitness",
    category: "life",
    icon: Dumbbell,
    tag: "Discipline",
    note: "Consistent strength training and conditioning to be physically and mentally strong.",
  },
  {
    id: "gaming",
    label: "Gaming on PS4 & Switch 2",
    shortLabel: "Gaming",
    category: "life",
    icon: Gamepad2,
    tag: "Co-op & Story",
    note: "Story-driven campaigns, tactical shooters, and couch co-op sessions.",
  },
  {
    id: "animals",
    label: "Animal lover",
    shortLabel: "Animal lover",
    category: "life",
    icon: PawPrint,
    tag: "Soft Spot",
    note: "Always stopping to pet every dog on the block.",
  },
  {
    id: "yat",
    label: "😎💻🎮🎸🐼.y.at",
    shortLabel: "😎💻🎮🎸🐼.y.at",
    category: "life",
    emoji: "🐼",
    tag: "Emoji ID",
    href: "https://😎💻🎮🎸🐼.y.at",
    cta: "Visit",
    note: "My five-emoji corner of the internet.",
  },
];

const CATEGORIES: Array<{ id: TinkerCategory | "all"; label: string }> = [
  { id: "all", label: `All (${TINKER_ITEMS.length})` },
  { id: "homelab", label: "Homelab & IoT" },
  { id: "ai", label: "AI & Code" },
  { id: "life", label: "Off-Screen" },
];

export function TinkererWorkbench() {
  const [selectedTinkerId, setSelectedTinkerId] = useState("n8n");
  const [activeCategory, setActiveCategory] = useState<
    TinkerCategory | "all"
  >("all");
  // Build loop lives on Home now (build-loop.tsx).

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") return TINKER_ITEMS;
    return TINKER_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const selectedTinker =
    TINKER_ITEMS.find((item) => item.id === selectedTinkerId) ||
    TINKER_ITEMS[0];

  const handleSelectTinker = (item: TinkerItem) => {
    setSelectedTinkerId(item.id);
  };

  return (
    <div className="mx-auto w-full max-w-[560px] text-ink">
      <div className="relative overflow-hidden rounded-xl border border-ink/10 bg-paper p-5 shadow-xl sm:p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 animate-pulse rounded-full bg-sage/15 blur-2xl"
          style={{ animationDuration: "7s" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-14 h-52 w-52 animate-pulse rounded-full bg-terracotta/10 blur-2xl"
          style={{ animationDuration: "9s" }}
        />

        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
        >
          <defs>
            <pattern
              id="workbench-dots"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <circle
                cx="1.5"
                cy="1.5"
                r="1"
                style={{ fill: "var(--color-sage)" }}
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#workbench-dots)" />
        </svg>

        <div className="relative z-10 flex items-center justify-between gap-2 border-b border-ink/10 pb-4">
          <div className="flex min-w-0 items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-moss" />
            <span className="shrink-0 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
              Tinkerer Workbench
            </span>
          </div>

        </div>

        <div className="relative z-10 pt-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Beyond the IDE · Off the Clock
            </span>

            <div className="flex flex-wrap items-center gap-1 rounded-lg border border-ink/10 bg-cream p-0.5">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    aria-pressed={active}
                    className={cn(
                      "whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-medium transition-all",
                      active
                        ? "bg-ink text-cream shadow-sm"
                        : "text-muted-foreground hover:text-ink",
                    )}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Reserve fits the unfiltered (tallest) pill grid at each
              width band, so switching category never shifts the
              drawer/footer below. Values measured from the All view;
              a fixed 164px only held from ~440px up. */}
          <div className="flex min-h-[400px] flex-wrap content-start gap-1.5 min-[300px]:min-h-[298px] min-[340px]:min-h-[232px] min-[400px]:min-h-[198px] min-[440px]:min-h-[164px]">
            {filteredItems.map((item) => {
              const Icon = item.icon;
              const isSelected = item.id === selectedTinker.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectTinker(item)}
                  aria-pressed={isSelected}
                  className={cn(
                    "group inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-left text-[11px] transition-all duration-200",
                    isSelected
                      ? "border-terracotta bg-terracotta text-bone shadow-sm dark:text-[#140c0a]"
                      : "border-ink/15 bg-cream text-ink hover:border-moss",
                  )}
                >
                  {item.emoji ? (
                    <span className="text-xs leading-none">{item.emoji}</span>
                  ) : (
                    Icon && (
                      <Icon
                        className={cn(
                          "h-3.5 w-3.5 shrink-0 transition-colors",
                          !isSelected &&
                            "text-terracotta group-hover:text-clay",
                        )}
                      />
                    )
                  )}
                  <span className="whitespace-nowrap font-medium leading-none">
                    {item.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Every detail stacked in one grid cell, only the selected
              one visible: the cell is as tall as the tallest detail at
              the current width, so pill swaps never shift the footer
              below. A fixed reserve (the old min-h-[96px]) undershot
              on mobile, where longer notes wrap to 3-4 lines and
              pushed the footer down. Invisible copies are inert and
              aria-hidden so they stay out of tab order/assistive tech.
              The title wraps instead of truncating: full-width on its
              own row below the tag/CTA on mobile (long labels like
              NAS have room instead of clipping), inline from sm: up
              (still wrapping, never overflowing, if space is tight). */}
          <div className="grid">
            {TINKER_ITEMS.map((item) => {
              const isSelected = item.id === selectedTinker.id;
              const isBanner = item.id === "n8n";
              return (
                <div
                  key={item.id}
                  aria-hidden={!isSelected}
                  inert={!isSelected}
                  onClick={
                    isBanner ? () => handleSelectTinker(item) : undefined
                  }
                  role={isBanner ? "button" : undefined}
                  tabIndex={isBanner ? 0 : undefined}
                  onKeyDown={
                    isBanner
                      ? (e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            handleSelectTinker(item);
                          }
                        }
                      : undefined
                  }
                  className={cn(
                    "col-start-1 row-start-1 mt-3 rounded-md border shadow-sm",
                    isBanner
                      ? "cursor-pointer border-moss bg-sage/20 p-3.5 transition-all duration-200"
                      : "border-ink/10 bg-cream p-3",
                    !isSelected && "invisible",
                  )}
                >
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
                    <span
                      className={cn(
                        "order-1 inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                        isBanner
                          ? "bg-moss text-bone dark:text-[#140c0a]"
                          : "border border-sage/40 bg-sage/20 text-moss",
                      )}
                    >
                      {isBanner && <Workflow className="h-3 w-3 text-gold" />}
                      <span>{item.tag}</span>
                    </span>

                    {item.href && (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="order-2 ml-auto inline-flex shrink-0 items-center gap-1 rounded-md bg-ink px-2.5 py-0.5 text-[10.5px] font-medium text-cream transition-colors hover:bg-terracotta hover:text-bone sm:order-3 dark:hover:text-[#140c0a]"
                      >
                        <span>{item.cta || "Open"}</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}

                    <h4
                      className="order-3 min-w-0 basis-full text-xs font-semibold leading-snug text-ink sm:order-2 sm:basis-auto sm:flex-1"
                      title={item.label}
                    >
                      {item.label}
                    </h4>
                  </div>

                  <p className="mt-1.5 text-[12px] leading-relaxed text-ink/80">
                    {item.note}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative z-10 mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-ink/10 pt-3 text-[11px] text-muted-foreground">
          <span>
            <strong className="font-semibold text-moss">Day:</strong>{" "}
            Architecture &amp; Growth
          </span>
          <span className="italic text-terracotta">
            ship · tinker · repeat
          </span>
          <span>
            <strong className="font-semibold text-moss">Night:</strong>{" "}
            Homelab &amp; Beats
          </span>
        </div>
      </div>
    </div>
  );
}
