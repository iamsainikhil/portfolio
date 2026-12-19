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
import { db, isFirebaseConfigured } from "@/lib/firebase/client";
import { memoizeServer } from "@/lib/server-memo";
import type {
  AboutCard,
  Comment,
  Like,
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

/** Angular: LikesCommentsService, subcollection `projects/{id}/likes`. */
const getProjectLikesImpl = cache(
  async function getProjectLikesImpl(id: string): Promise<Like[]> {
    if (!isFirebaseConfigured) return [];
    try {
      return await getCollection<Like>(`projects/${id}/likes`);
    } catch (error) {
      console.warn("[firestore] getProjectLikes failed:", error);
      return [];
    }
  },
);

export function getProjectLikes(id: string): Promise<Like[]> {
  return memoizeServer(`firestore:likes:${id}`, () => getProjectLikesImpl(id));
}

// Angular LikesCommentsService.getOrderedCommentsData: approved comments.
const getApprovedProjectCommentsImpl = cache(
  async function getApprovedProjectCommentsImpl(
    id: string,
  ): Promise<Comment[]> {
    if (!isFirebaseConfigured) return [];
    try {
      const comments = await getCollection<Comment>(`projects/${id}/comments`, [
        where("approved", "==", true),
      ]);
      return comments.sort((a, b) =>
        (b.dateAdded ?? "").localeCompare(a.dateAdded ?? ""),
      );
    } catch (error) {
      console.warn("[firestore] getApprovedProjectComments failed:", error);
      return [];
    }
  },
);

export function getApprovedProjectComments(id: string): Promise<Comment[]> {
  return memoizeServer(`firestore:comments:${id}`, () =>
    getApprovedProjectCommentsImpl(id),
  );
}
