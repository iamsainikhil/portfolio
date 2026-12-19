// In-process memoizer for server data reads (Firestore / Prismic).
//
// Page-level ISR (`revalidate = 60`) covers production HTML, but it does
// not help `next dev` (no prefetch, no data-cache reuse), where every
// card click used to re-run the full set of SDK queries against the
// slow web client. This keeps successful results for a short TTL in
// the server process, de-dupes concurrent calls by sharing the promise,
// and never caches empty/error results so a transient outage cannot
// stick. TTL matches the pages' 60s revalidate window.

interface MemoEntry {
  expires: number;
  value: Promise<unknown>;
}

const store = new Map<string, MemoEntry>();

const DEFAULT_TTL_MS = 60_000;

export function memoizeServer<T>(
  key: string,
  fn: () => Promise<T>,
  ttlMs: number = DEFAULT_TTL_MS,
): Promise<T> {
  const now = Date.now();
  const hit = store.get(key);
  if (hit && hit.expires > now) {
    return hit.value as Promise<T>;
  }

  const promise = fn().then(
    (value) => {
      if (value == null || (Array.isArray(value) && value.length === 0)) {
        store.delete(key);
      }
      return value;
    },
    (error) => {
      store.delete(key);
      throw error;
    },
  );
  store.set(key, { value: promise as Promise<unknown>, expires: now + ttlMs });
  return promise;
}
