import { cache } from "react";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  where,
  type QueryConstraint,
} from "firebase/firestore";
import { commentAvatar } from "@/lib/avatar";
import { db, isFirebaseConfigured } from "@/lib/firebase/client";
import { memoizeServer } from "@/lib/server-memo";
import type {
  AboutCard,
  Comment,
  Project,
  Story,
} from "@/lib/firebase/types";

// Server data layer: mirrors the Angular services' queries and degrades
// to null/[] when env is missing or reads fail. Server Components only —
// client writes use `db` from firebase/client.ts.
//
// Every getter is wrapped twice: React `cache()` de-dupes identical
// calls within one request (e.g. `generateMetadata` + page both asking
// for the project), and `memoizeServer` reuses successful results for
// 60s across requests in this process. The second layer matters in
// `next dev`, where Next does not prefetch routes or reuse its data
// cache, so each card click re-ran every Firestore query over the web
// SDK. Empty/error results are never memoized (see server-memo.ts).

// Timestamps -> ISO strings for server/client serialization.
function normalizeValue<T>(value: T): T {
  if (value === null || value === undefined) return value;
  if (
    typeof value === "object" &&
    "toDate" in (value as Record<string, unknown>) &&
    typeof (value as unknown as { toDate: unknown }).toDate === "function"
  ) {
    return (value as unknown as { toDate: () => Date })
      .toDate()
      .toISOString() as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => normalizeValue(item)) as T;
  }
  if (typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
      out[key] = normalizeValue(entry);
    }
    return out as T;
  }
  return value;
}

function withId<T>(id: string, data: unknown): T {
  return normalizeValue({ ...(data as Record<string, unknown>), id }) as T;
}

async function getCollection<T>(
  path: string,
  constraints: QueryConstraint[] = [],
): Promise<T[]> {
  if (!db) return [];
  const snap = await getDocs(query(collection(db, path), ...constraints));
  return snap.docs.map((d) => withId<T>(d.id, d.data()));
}

/** Angular: AboutService, collection `about-card`. */
const getAboutCardsImpl = cache(
  async function getAboutCardsImpl(): Promise<AboutCard[]> {
    if (!isFirebaseConfigured) return [];
    try {
      return await getCollection<AboutCard>("about-card");
    } catch (error) {
      console.warn("[firestore] getAboutCards failed:", error);
      return [];
    }
  },
);

export function getAboutCards(): Promise<AboutCard[]> {
  return memoizeServer("firestore:about-card", getAboutCardsImpl);
}

/**
 * Angular ProjectsService.getProjectsData: display == true, dateAdded desc.
 * Falls back to in-memory sort if the composite index is missing.
 */
const getProjectsImpl = cache(
  async function getProjectsImpl(): Promise<Project[]> {
    if (!isFirebaseConfigured) return [];
    try {
      return await getCollection<Project>("projects", [
        where("display", "==", true),
        orderBy("dateAdded", "desc"),
      ]);
    } catch (error) {
      console.warn(
        "[firestore] getProjects composite query failed, falling back:",
        error,
      );
      try {
        const projects = await getCollection<Project>("projects", [
          where("display", "==", true),
        ]);
        return projects.sort((a, b) =>
          (b.dateAdded ?? "").localeCompare(a.dateAdded ?? ""),
        );
      } catch (fallbackError) {
        console.warn("[firestore] getProjects fallback failed:", fallbackError);
        return [];
      }
    }
  },
);

export function getProjects(): Promise<Project[]> {
  return memoizeServer("firestore:projects", getProjectsImpl);
}

/** Angular: ProjectsService.getProjectData, doc `projects/{id}`. */
const getProjectImpl = cache(
  async function getProjectImpl(id: string): Promise<Project | null> {
    if (!db) return null;
    try {
      const snap = await getDoc(doc(db, "projects", id));
      return snap.exists() ? withId<Project>(snap.id, snap.data()) : null;
    } catch (error) {
      console.warn("[firestore] getProject failed:", error);
      return null;
    }
  },
);

export function getProject(id: string): Promise<Project | null> {
  return memoizeServer(`firestore:project:${id}`, () => getProjectImpl(id));
}

/** Angular: ProjectsService.getStoryData, subcollection `projects/{id}/story`. */
const getProjectStoryImpl = cache(
  async function getProjectStoryImpl(id: string): Promise<Story[]> {
    if (!isFirebaseConfigured) return [];
    try {
      return await getCollection<Story>(`projects/${id}/story`);
    } catch (error) {
      console.warn("[firestore] getProjectStory failed:", error);
      return [];
    }
  },
);

export function getProjectStory(id: string): Promise<Story[]> {
  return memoizeServer(`firestore:story:${id}`, () =>
    getProjectStoryImpl(id),
  );
}

async function readComments(
  collectionPath: string,
  constraints: QueryConstraint[],
): Promise<Comment[]> {
  try {
    return await getCollection<Comment>(collectionPath, constraints);
  } catch (error) {
    console.warn(`[firestore] comments read failed for ${collectionPath}:`, error);
    return [];
  }
}

// Approved comments for a page, from both storage generations:
// legacy `<path>/comments` docs and the top-level `comments` collection
// (newest first, de-duped by id). Both queries filter on approved == true
// because the rules only expose approved comments; the top-level one also
// filters on pagePath. Two equality filters merge-join the automatic
// single-field indexes, so no composite index is needed.
const getApprovedCommentsImpl = cache(
  async function getApprovedCommentsImpl(path: string): Promise<Comment[]> {
    if (!isFirebaseConfigured) return [];
    const [legacy, current] = await Promise.all([
      readComments(`${path}/comments`, [where("approved", "==", true)]),
      readComments("comments", [
        where("pagePath", "==", path),
        where("approved", "==", true),
      ]),
    ]);
    const byId = new Map<string, Comment>();
    for (const comment of [...legacy, ...current]) {
      if (comment.approved) byId.set(comment.id ?? comment.message, comment);
    }
    // Avatars are generated here on the server and passed down as data
    // URIs, so the client bundle never imports DiceBear definitions
    // just to render the comment list.
    return [...byId.values()]
      .sort((a, b) => (b.dateAdded ?? "").localeCompare(a.dateAdded ?? ""))
      .map((comment) => ({ ...comment, avatarUrl: commentAvatar(comment) }));
  },
);

export function getApprovedProjectComments(id: string): Promise<Comment[]> {
  return memoizeServer(`firestore:comments:projects/${id}`, () =>
    getApprovedCommentsImpl(`projects/${id}`),
  );
}

export function getApprovedArticleComments(uid: string): Promise<Comment[]> {
  return memoizeServer(`firestore:comments:articles/${uid}`, () =>
    getApprovedCommentsImpl(`articles/${uid}`),
  );
}

/** `reactions/{pageKey}` emoji counts; {} when missing or unreadable. */
const getReactionsImpl = cache(
  async function getReactionsImpl(
    pageKey: string,
  ): Promise<Record<string, number>> {
    if (!db) return {};
    try {
      const snap = await getDoc(doc(db, "reactions", pageKey));
      if (!snap.exists()) return {};
      const counts = snap.data().counts;
      return counts && typeof counts === "object" ? counts : {};
    } catch (error) {
      console.warn("[firestore] getReactions failed:", error);
      return {};
    }
  },
);

export function getReactions(pageKey: string): Promise<Record<string, number>> {
  return memoizeServer(`firestore:reactions:${pageKey}`, () =>
    getReactionsImpl(pageKey),
  );
}
