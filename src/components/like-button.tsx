"use client";

import { useEffect, useState } from "react";
import {
  doc,
  runTransaction,
  setDoc,
} from "firebase/firestore";
import { Heart } from "lucide-react";
import { db } from "@/lib/firebase/client";
import { cn } from "@/lib/utils";

const LIKES_STORAGE_KEY = "likes";

/**
 * Like toggle for project pages, mirroring the old Angular likes
 * component: liked state is remembered in localStorage under the
 * same `likes` key (array of project ids) the old site used, and
 * the count lives on the first document in the
 * `projects/{id}/likes` subcollection ({count}).
 */
export function LikeButton({
  projectId,
  likeDocId,
  initialCount,
}: {
  projectId: string;
  likeDocId: string | null;
  initialCount: number;
}) {
  const [count, setCount] = useState(initialCount);
  const [liked, setLiked] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(LIKES_STORAGE_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed) && parsed.includes(projectId)) {
        setLiked(true);
      }
    } catch {
      // Corrupted/unavailable storage: treat as not liked.
    }
  }, [projectId]);

  function persistLiked(nextLiked: boolean) {
    try {
      const raw = window.localStorage.getItem(LIKES_STORAGE_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      const list = Array.isArray(parsed)
        ? parsed.filter((id): id is string => typeof id === "string")
        : [];
      const next = nextLiked
        ? [...new Set([...list, projectId])]
        : list.filter((id) => id !== projectId);
      window.localStorage.setItem(LIKES_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage unavailable: the toggle still works for this session.
    }
  }

  async function toggleLike() {
    if (!db || busy) return;
    const nextLiked = !liked;
    const previousCount = count;
    setBusy(true);
    setLiked(nextLiked);
    setCount((current) =>
      nextLiked ? current + 1 : Math.max(0, current - 1),
    );
    persistLiked(nextLiked);

    try {
      if (likeDocId) {
        const ref = doc(db, "projects", projectId, "likes", likeDocId);
        await runTransaction(db, async (transaction) => {
          const snap = await transaction.get(ref);
          const current = snap.exists()
            ? Number(snap.data().count ?? 0)
            : 0;
          transaction.update(ref, {
            count: nextLiked ? current + 1 : Math.max(0, current - 1),
          });
        });
      } else if (nextLiked) {
        // No likes doc yet: create the canonical one.
        await setDoc(doc(db, "projects", projectId, "likes", "likes"), {
          count: 1,
        });
      }
    } catch (error) {
      console.error("[likes] toggle failed:", error);
      setLiked(!nextLiked);
      setCount(previousCount);
      persistLiked(!nextLiked);
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      onClick={toggleLike}
      disabled={busy || !db}
      aria-pressed={liked}
      aria-label={liked ? "Unlike this project" : "Like this project"}
      className={cn(
        "inline-flex min-h-12 items-center gap-2 rounded-full border px-4 py-2 text-sm transition",
        liked
          ? "border-terracotta/40 bg-terracotta/10 text-terracotta"
          : "border-ink/15 bg-paper text-muted-foreground hover:border-terracotta/40 hover:text-terracotta",
        busy && "opacity-60",
        !db && "cursor-not-allowed opacity-60",
      )}
    >
      <Heart
        className={cn("size-4", liked && "fill-terracotta text-terracotta")}
        aria-hidden="true"
      />
      {count} {count === 1 ? "like" : "likes"}
    </button>
  );
}
