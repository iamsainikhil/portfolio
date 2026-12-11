/**
 * Firestore document shapes ported from the Angular portfolio
 * (`iamsainikhil.github.io/src/app/shared/models/`), extended with the
 * fields the old templates actually used (e.g. Project.tags/githubUrl/
 * imageUrl, Achievement.display) which the old model classes omitted.
 *
 * Timestamp fields are normalized to ISO strings by the data layer
 * (see normalizeValue in src/lib/data/firestore.ts) so they are safe to
 * pass from Server Components to Client Components.
 */

export interface AboutCard {
  id?: string;
  name: string;
  jobTitle: string;
  company: string;
  education: string;
  university: string;
  avatar: string;
}

export interface Project {
  id?: string;
  title: string;
  url?: string;
  githubUrl?: string;
  imageUrl?: string;
  shortInfo: string;
  tags?: string[];
  /** Only documents with display === true were shown on the old site. */
  display?: boolean;
  /** Firestore Timestamp, normalized to an ISO string by the data layer. */
  dateAdded?: string | null;
}

interface StoryEntry {
  title: string;
  info: string;
}

interface StoryTimeline {
  startDate?: string | null;
  endDate?: string | null;
  startInfo: string;
  endInfo: string;
}

export interface Story {
  id?: string;
  /** Shape used by the old project-page template (`story.data.data`). */
  data?: StoryEntry[];
  timeline?: StoryTimeline;
  // Legacy fields from the old Story model class (may appear in older docs):
  bts?: { title: string; info: string };
  description?: { title: string; info: string };
  fun?: { title: string; info: string };
}

export interface Like {
  id?: string;
  count: number;
}

export interface Comment {
  id?: string;
  name: string;
  email: string;
  message: string;
  approved: boolean;
  avatarUrl?: string;
  gender?: string;
  /** Firestore Timestamp, normalized to an ISO string by the data layer. */
  dateAdded?: string | null;
}

