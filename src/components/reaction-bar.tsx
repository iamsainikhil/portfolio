"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { doc, getDoc, onSnapshot, runTransaction } from "firebase/firestore";
import { db } from "@/lib/firebase/client";
import { REACTIONS } from "@/lib/engagement";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "reactions";
const REACTION_KEYS = new Set(REACTIONS.map(({ key }) => key));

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

/** Reaction keys stored for this page, in the order they were picked. */
function storedReactionKeys(pageKey: string): string[] {
  const prefix = `${pageKey}:`;
  return readReacted()
    .filter((id) => id.startsWith(prefix))
    .map((id) => id.slice(prefix.length))
    .filter((key) => REACTION_KEYS.has(key));
}

/** Replace this page's stored reactions with at most one selection. */
function persistSelected(pageKey: string, selected: string | null) {
  const prefix = `${pageKey}:`;
  const rest = readReacted().filter((id) => !id.startsWith(prefix));
  persistReacted(selected ? [...rest, `${prefix}${selected}`] : rest);
}

// Disqus-style reaction cluster. Exactly one reaction per page per
// browser: clicking the selected emoji removes it, clicking another
// switches to it. Counts live in `reactions/{pageKey}`.
export function ReactionBar({
  pageKey,
  initialCounts,
}: {
  pageKey: string;
  initialCounts: Record<string, number>;
}) {
  const [counts, setCounts] = useState(initialCounts);
  const [selected, setSelected] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const busyRef = useRef(false);
  const cleanedRef = useRef(false);

  // Live counts: approvals and other visitors' reactions appear without
  // a refresh. Snapshots are ignored while our own transaction is in
  // flight (optimistic state is ahead of the server until it commits);
  // react() re-syncs with a getDoc once it settles.
  useEffect(() => {
    if (!db) return;
    const unsubscribe = onSnapshot(
      doc(db, "reactions", pageKey),
      (snap) => {
        if (busyRef.current) return;
        setCounts(
          snap.exists()
            ? ((snap.data().counts as Record<string, number>) ?? {})
            : {},
        );
      },
      (error) => console.warn("[reactions] listener failed:", error),
    );
    return unsubscribe;
  }, [pageKey]);

  // Restore the stored selection. Browsers from the multi-select era
  // may hold several; keep the most recent and decrement the extras
  // once so their counts do not linger.
  useEffect(() => {
    const stored = [...new Set(storedReactionKeys(pageKey))];
    if (!stored.length) return;
    const latest = stored[stored.length - 1];
    setSelected(latest);
    persistSelected(pageKey, latest);

    const extras = stored.slice(0, -1);
    if (!extras.length || !db || cleanedRef.current) return;
    cleanedRef.current = true;
    const cleanupKey = `reactions-cleaned:${pageKey}:${extras.join(",")}`;
    try {
      if (window.sessionStorage.getItem(cleanupKey)) return;
      window.sessionStorage.setItem(cleanupKey, "1");
    } catch {
      // Session storage unavailable: the ref guard still applies.
    }
    void (async () => {
      try {
        const ref = doc(db, "reactions", pageKey);
        // One write per extra: rules allow a total change of at most
        // one per write.
        for (const key of extras) {
          await runTransaction(db, async (transaction) => {
            const snap = await transaction.get(ref);
            if (!snap.exists()) return;
            const next = {
              ...((snap.data().counts as Record<string, number>) ?? {}),
            };
            next[key] = Math.max(0, (next[key] ?? 0) - 1);
            transaction.set(ref, { counts: next }, { merge: true });
          });
        }
        // Counts converge via the snapshot listener above; applying a
        // local decrement here as well would double-count.
      } catch (error) {
        console.error("[reactions] cleanup failed:", error);
      }
    })();
  }, [pageKey]);

  async function react(key: string) {
    if (!db || busy) return;

    const previous = selected;
    const nextSelected = previous === key ? null : key;
    const previousCounts = counts;

    // One transaction covers toggle-off (-1), switch (-1/+1), and add (+1).
    const deltas: Record<string, number> = {};
    if (previous && previous !== key) deltas[previous] = -1;
    deltas[key] = previous === key ? -1 : 1;

    busyRef.current = true;
    setBusy(key);
    setCounts((current) => {
      const next = { ...current };
      for (const [deltaKey, delta] of Object.entries(deltas)) {
        next[deltaKey] = Math.max(0, (next[deltaKey] ?? 0) + delta);
      }
      return next;
    });
    setSelected(nextSelected);
    persistSelected(pageKey, nextSelected);

    try {
      const ref = doc(db, "reactions", pageKey);
      await runTransaction(db, async (transaction) => {
        const snap = await transaction.get(ref);
        const next = snap.exists()
          ? { ...((snap.data().counts as Record<string, number>) ?? {}) }
          : {};
        for (const [deltaKey, delta] of Object.entries(deltas)) {
          next[deltaKey] = Math.max(0, (next[deltaKey] ?? 0) + delta);
        }
        transaction.set(ref, { counts: next }, { merge: true });
      });
    } catch (error) {
      console.error("[reactions] failed:", error);
      setCounts(previousCounts);
      setSelected(previous);
      persistSelected(pageKey, previous);
    } finally {
      busyRef.current = false;
      setBusy(null);
      // Snapshots ignored while busy may have missed the committed
      // state; re-sync once from the server.
      void getDoc(doc(db, "reactions", pageKey))
        .then((snap) => {
          if (!busyRef.current) {
            setCounts(
              snap.exists()
                ? ((snap.data().counts as Record<string, number>) ?? {})
                : {},
            );
          }
        })
        .catch(() => undefined);
    }
  }

  const total = REACTIONS.reduce(
    (sum, { key }) => sum + (counts[key] ?? 0),
    0,
  );

  return (
    <section
      id="reactions"
      aria-labelledby="reactions-heading"
      className="scroll-mt-32 text-center"
    >
      <h2
        id="reactions-heading"
        tabIndex={-1}
        className="font-display text-2xl font-bold text-ink"
      >
        What do you think?
      </h2>
      <p
        aria-live="polite"
        className="mt-1 font-mono text-[10px] uppercase tracking-[.22em] text-muted-foreground"
      >
        {total} {total === 1 ? "response" : "responses"}
      </p>

      <div className="mt-7 flex flex-wrap items-start justify-center gap-x-4 gap-y-5 sm:gap-x-8">
        {REACTIONS.map(({ key, image, label }) => {
          const active = selected === key;
          const count = counts[key] ?? 0;
          return (
            <button
              key={key}
              type="button"
              onClick={() => react(key)}
              disabled={!db || busy !== null}
              aria-pressed={active}
              aria-label={`${label} (${count})`}
              title={label}
              className={cn(
                "group flex w-16 flex-col items-center gap-1 px-1 py-2",
                busy === key && "opacity-60",
                !db && "cursor-not-allowed opacity-60",
              )}
            >
              <motion.span
                aria-hidden="true"
                animate={
                  active
                    ? { scale: [1, 1.5, 1], rotate: [0, -12, 12, 0] }
                    : { scale: 1, rotate: 0 }
                }
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="block"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image}
                  alt=""
                  width={40}
                  height={40}
                  draggable={false}
                  className={cn(
                    "transition-all duration-200 group-hover:scale-110",
                    active ? "size-10" : "size-8",
                  )}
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
              <span
                className={cn(
                  "text-[11px] leading-tight",
                  active
                    ? "font-semibold text-terracotta"
                    : "text-muted-foreground",
                )}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
