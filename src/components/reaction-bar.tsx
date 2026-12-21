"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { doc, runTransaction } from "firebase/firestore";
import { db } from "@/lib/firebase/client";
import { REACTIONS } from "@/lib/engagement";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "reactions";

function readReacted(): string[] {
  try {
    const parsed: unknown = JSON.parse(
      window.localStorage.getItem(STORAGE_KEY) ?? "[]",
    );
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === "string")
      : [];
  } catch {
    return [];
  }
}

function persistReacted(ids: string[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Storage unavailable: reactions still work for this session.
  }
}

// Disqus-style reaction cluster. One reaction per emoji per browser
// (tracked in localStorage), counts stored in `reactions/{pageKey}`.
export function ReactionBar({
  pageKey,
  initialCounts,
}: {
  pageKey: string;
  initialCounts: Record<string, number>;
}) {
  const [counts, setCounts] = useState(initialCounts);
  const [reacted, setReacted] = useState<ReadonlySet<string>>(new Set());
  const [busy, setBusy] = useState<string | null>(null);

  useEffect(() => {
    setReacted(new Set(readReacted()));
  }, []);

  async function react(key: string) {
    const storageId = `${pageKey}:${key}`;
    if (!db || busy || reacted.has(storageId)) return;

    setBusy(key);
    setCounts((current) => ({
      ...current,
      [key]: (current[key] ?? 0) + 1,
    }));
    setReacted((current) => new Set(current).add(storageId));
    persistReacted([...readReacted(), storageId]);

    try {
      const ref = doc(db, "reactions", pageKey);
      await runTransaction(db, async (transaction) => {
        const snap = await transaction.get(ref);
        const next = snap.exists()
          ? { ...((snap.data().counts as Record<string, number>) ?? {}) }
          : {};
        next[key] = (next[key] ?? 0) + 1;
        transaction.set(ref, { counts: next });
      });
    } catch (error) {
      console.error("[reactions] failed:", error);
      setCounts((current) => ({
        ...current,
        [key]: Math.max(0, (current[key] ?? 1) - 1),
      }));
      setReacted((current) => {
        const next = new Set(current);
        next.delete(storageId);
        return next;
      });
      persistReacted(readReacted().filter((id) => id !== storageId));
    } finally {
      setBusy(null);
    }
  }

  const total = REACTIONS.reduce(
    (sum, { key }) => sum + (counts[key] ?? 0),
    0,
  );

  return (
    <section aria-label="Reactions" className="text-center">
      <h2 className="font-display text-2xl font-bold text-ink">
        What do you think?
      </h2>
      <p className="mt-1 font-mono text-[10px] uppercase tracking-[.22em] text-muted-foreground">
        {total} {total === 1 ? "response" : "responses"}
      </p>

      <div className="mt-7 flex flex-wrap items-start justify-center gap-x-4 gap-y-5 sm:gap-x-8">
        {REACTIONS.map(({ key, image, label }) => {
          const active = reacted.has(`${pageKey}:${key}`);
          const count = counts[key] ?? 0;
          return (
            <button
              key={key}
              type="button"
              onClick={() => react(key)}
              disabled={!db || busy === key || active}
              aria-pressed={active}
              aria-label={`${label} (${count})`}
              className={cn(
                "group flex w-16 flex-col items-center gap-1 rounded-2xl px-1 py-2 transition",
                active ? "bg-terracotta/10" : "hover:bg-ink/5",
                busy === key && "opacity-60",
                !db && "cursor-not-allowed opacity-60",
              )}
            >
              <motion.span
                aria-hidden="true"
                animate={
                  active
                    ? { scale: [1, 1.45, 1], rotate: [0, -12, 12, 0] }
                    : { scale: 1, rotate: 0 }
                }
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="block"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image}
                  alt=""
                  width={32}
                  height={32}
                  draggable={false}
                  className="size-8"
                />
              </motion.span>
              <span
                className={cn(
                  "font-display text-lg font-bold leading-none",
                  active ? "text-terracotta" : "text-ink",
                )}
              >
                {count}
              </span>
              <span className="text-[11px] leading-tight text-muted-foreground">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
