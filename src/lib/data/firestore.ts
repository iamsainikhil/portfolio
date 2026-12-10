import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  where,
  type QueryConstraint,
} from "firebase/firestore";
import { db, isFirebaseConfigured } from "@/lib/firebase/client";
import type {
  About,
  AboutCard,
  Achievement,
  Avatar,
  Comment,
  Like,
  Project,
  Skills,
  Story,
} from "@/lib/firebase/types";

/**
 * Server data layer for Firestore. Every function mirrors a query the
 * Angular services made (collection names and filters preserved), is
 * safe to call from Server Components, and degrades to null/[] when
 * Firebase env vars are missing or a read fails — so the site renders
 * (with empty sections) instead of crashing before env is configured.
 *
 * Do NOT import this from Client Components; client writes use
 * `db` from src/lib/firebase/client.ts directly.
 */

// Firestore Timestamps become ISO strings so results are serializable
// across the server/client boundary.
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

async function getFirst<T>(path: string): Promise<T | null> {
  const docs = await getCollection<T>(path, [limit(1)]);
  return docs[0] ?? null;
}

/** Angular: AboutService — collection `about` (single-doc content). */
export async function getAbout(): Promise<About | null> {
  if (!isFirebaseConfigured) return null;
  try {
    return await getFirst<About>("about");
  } catch (error) {
    console.warn("[firestore] getAbout failed:", error);
    return null;
  }
}

/** Angular: AboutService — collection `about-card`. */
export async function getAboutCards(): Promise<AboutCard[]> {
  if (!isFirebaseConfigured) return [];
  try {
    return await getCollection<AboutCard>("about-card");
  } catch (error) {
    console.warn("[firestore] getAboutCards failed:", error);
    return [];
  }
}

/** Angular: SkillsService — collection `skills` (single-doc content). */
export async function getSkills(): Promise<Skills | null> {
  if (!isFirebaseConfigured) return null;
  try {
    return await getFirst<Skills>("skills");
  } catch (error) {
    console.warn("[firestore] getSkills failed:", error);
    return null;
  }
}

/** Angular: AvatarService — collection `avatars`. */
export async function getAvatars(): Promise<Avatar | null> {
  if (!isFirebaseConfigured) return null;
  try {
    return await getFirst<Avatar>("avatars");
  } catch (error) {
    console.warn("[firestore] getAvatars failed:", error);
    return null;
  }
}

/** Angular: AchievementsService — `achievements` where display == true. */
export async function getAchievements(
  max?: number,
): Promise<Achievement[]> {
  if (!isFirebaseConfigured) return [];
  try {
    const constraints: QueryConstraint[] = [where("display", "==", true)];
    if (max) constraints.push(limit(max));
    return await getCollection<Achievement>("achievements", constraints);
  } catch (error) {
    console.warn("[firestore] getAchievements failed:", error);
    return [];
  }
}

/**
 * Angular: ProjectsService.getProjectsData —
 * `projects` where display == true, orderBy dateAdded desc.
 * Falls back to filtering + in-memory sort if the composite index for
 * (display, dateAdded) is missing in this Firebase project.
 */
export async function getProjects(): Promise<Project[]> {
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
}

/** Angular: ProjectsService.getProjectData — doc `projects/{id}`. */
export async function getProject(id: string): Promise<Project | null> {
  if (!db) return null;
  try {
    const snap = await getDoc(doc(db, "projects", id));
    return snap.exists() ? withId<Project>(snap.id, snap.data()) : null;
  } catch (error) {
    console.warn("[firestore] getProject failed:", error);
    return null;
  }
}

/** Angular: ProjectsService.getStoryData — subcollection `projects/{id}/story`. */
export async function getProjectStory(id: string): Promise<Story[]> {
  if (!isFirebaseConfigured) return [];
  try {
    return await getCollection<Story>(`projects/${id}/story`);
  } catch (error) {
    console.warn("[firestore] getProjectStory failed:", error);
    return [];
  }
}

/** Angular: LikesCommentsService — subcollection `projects/{id}/likes`. */
export async function getProjectLikes(id: string): Promise<Like[]> {
  if (!isFirebaseConfigured) return [];
  try {
    return await getCollection<Like>(`projects/${id}/likes`);
  } catch (error) {
    console.warn("[firestore] getProjectLikes failed:", error);
    return [];
  }
}

/**
 * Angular: LikesCommentsService.getOrderedCommentsData —
 * subcollection `projects/{id}/comments` where approved == true.
 */
export async function getApprovedProjectComments(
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
}
