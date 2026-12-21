// Firestore document shapes (from the Angular models, extended with
// fields the old templates used). Timestamps are normalized to ISO
// strings by the data layer for server/client serialization.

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

/** `reactions/{pageKey}`: emoji counts keyed by REACTIONS[].key. */
export interface ReactionDoc {
  id?: string;
  counts: Record<string, number>;
}

export interface Comment {
  id?: string;
  /** Content doc path, e.g. `projects/short-links` or `articles/<uid>`.
   * Only set on comments in the top-level `comments` collection. */
  pagePath?: string;
  name: string;
  email: string;
  message: string;
  approved: boolean;
  /** DiceBear style, seed, and option query string, chosen in the form. */
  avatarStyle?: string;
  avatarSeed?: string;
  avatarOptions?: string;
  avatarUrl?: string;
  gender?: string;
  /** Firestore Timestamp, normalized to an ISO string by the data layer. */
  dateAdded?: string | null;
}

