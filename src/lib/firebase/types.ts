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

export interface About {
  id?: string;
  caption: string;
  desktopInfo: string;
  education: string;
  job: string;
  mobileInfo: string;
}

export interface AboutCard {
  id?: string;
  name: string;
  jobTitle: string;
  company: string;
  education: string;
  university: string;
  city: string;
  state: string;
  avatar: string;
}

export interface Achievement {
  id?: string;
  title: string;
  caption: string;
  url: string;
  imageUrl: string;
  /** Only documents with display === true were shown on the old site. */
  display?: boolean;
  /** Present on certificate documents in Firestore. */
  certificate?: boolean;
  /** Firestore Timestamp, normalized to an ISO string by the data layer. */
  dateAdded?: string | null;
}

export interface Avatar {
  id?: string;
  men: string[];
  women: string[];
}

export interface Category {
  title: string;
  images: string[];
}

export interface Speciality {
  image: string;
  title: string;
}

export interface Skills {
  id?: string;
  caption: string;
  subTitle: string;
  specialities: Speciality[];
  webDesign: Category;
  uiDesign: Category;
  frontEnd: Category;
  backEnd: Category;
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

export interface StoryEntry {
  title: string;
  info: string;
}

export interface StoryTimeline {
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
  city?: string;
  country?: string;
  region?: string;
  latlong?: string;
}

export interface ContactMessage {
  id?: string;
  name?: string;
  email: string;
  message: string;
  dateAdded?: string | null;
  city?: string;
  country?: string;
  region?: string;
  latlong?: string;
  ip?: string;
  zipCode?: string;
}

export interface Subscriber {
  id?: string;
  email: string;
  productSubscribed: string;
  dateSubscribed?: string | null;
}
