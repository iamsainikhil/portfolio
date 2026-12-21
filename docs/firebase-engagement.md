# Engagement: reactions and comments

Shared by project and note pages. Everything is stored in Firestore; no
third-party comment widget.

## Data model

| Path | Shape | Who writes |
| --- | --- | --- |
| `reactions/{pageKey}` | `{ counts: { upvote, funny, love, surprised, angry, sad } }` | Any visitor, one reaction per page (add, switch, or remove) |
| `projects/{id}/comments/{commentId}` | `{ name, email, message, approved, dateAdded }` | Any visitor, `approved: false` |
| `articles/{uid}/comments/{commentId}` | same, legacy | Any visitor, `approved: false` |
| `comments/{commentId}` | `{ pagePath, name, email, message, approved, dateAdded, avatarStyle, avatarSeed, avatarOptions }` | Any visitor, `approved: false` |

New comments go to the top-level `comments` collection with
`pagePath` set to `projects/{id}` or `articles/{uid}`. One collection
means moderation is a single query instead of a walk through every
project and note.

`pageKey` is `project-{id}` or `note-{uid}` (see
`src/lib/engagement.ts`). The legacy `projects/{id}/likes` docs are
untouched; the site no longer reads them.

## Spam mitigation

Layers already in the app:

1. **Moderation by default.** Comments are written with
   `approved: false`, and the site only queries `approved == true`. Spam
   never renders, even if it reaches the database.
2. **Honeypot.** A hidden `website` field; bots that fill it get a fake
   success and no write.
3. **Time gate.** Submissions under 4 seconds after mount are rejected.
4. **Client cooldown.** One comment per page per browser per minute.
5. **Plain-text rendering.** Comment bodies render as text, never HTML.
6. **Rules validation.** Field whitelist, length caps, `approved` forced
   to `false`, `dateAdded` must be `request.time`, and each reaction
   count can move by at most one per write (add, switch, or remove).

What rules cannot do: rate-limit across clients or stop a determined bot
that respects the field rules. For that, add **App Check** (next
section). Until then, moderation is the backstop.

## Firestore rules

The canonical ruleset lives in [`firestore.rules`](../firestore.rules)
at the repo root; publish that file (Firebase console → Firestore →
Rules, or `firebase deploy --only firestore:rules`). No composite
index is needed: the top-level comments query filters on two equality
fields (`pagePath`, `approved`), which Firestore serves by merging the
automatic single-field indexes. A composite index would only be
required to sort by `dateAdded` in the same query.

Public content (projects, stories, reaction counts, approved
comments) is intentionally world-readable: this is a public portfolio
with no accounts, so the console linter flags those reads as
unrestricted. Writes are never unrestricted: contact, comments,
subscribers, and reactions are validated, and pending comments are
never readable by clients.

Publish `firestore.rules`. No index step is required.

For reference, the engagement-specific blocks from that file:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    function validLegacyComment() {
      let data = request.resource.data;
      return data.keys().hasOnly(
          ["name", "email", "message", "dateAdded", "approved", "gender",
           "avatarUrl", "city", "country", "region", "latlong", "ip",
           "zipCode"]
        )
        && data.name is string && data.name.size() >= 1 && data.name.size() <= 200
        && data.email is string && data.email.size() <= 254
        && data.message is string
        && data.message.size() >= 1 && data.message.size() <= 5000
        && data.dateAdded is timestamp
        && data.approved == false;
    }

    function validComment() {
      let data = request.resource.data;
      return data.keys().hasOnly(
          ["pagePath", "name", "email", "message", "approved", "dateAdded",
           "avatarStyle", "avatarSeed", "avatarOptions"]
        )
        && data.pagePath is string
        && data.pagePath.matches("^(projects|articles)/[a-zA-Z0-9_-]+$")
        && data.name is string && data.name.size() >= 2 && data.name.size() <= 80
        && data.email is string && data.email.size() <= 120
        && data.message is string
        && data.message.size() >= 3 && data.message.size() <= 2000
        && data.avatarStyle in
          ["notionists", "thumbs", "gaze-3d", "initial-face", "moods",
           "pixel-art"]
        && data.avatarSeed is string
        && data.avatarSeed.size() > 0 && data.avatarSeed.size() <= 80
        && data.avatarOptions is string && data.avatarOptions.size() <= 500
        && data.approved == false
        && data.dateAdded == request.time;
    }

    function reactionKeys(counts) {
      return counts.keys().hasOnly(
        ["upvote", "funny", "love", "surprised", "angry", "sad"]
      );
    }

    function reactionTotal(counts) {
      return counts.get("upvote", 0) + counts.get("funny", 0)
        + counts.get("love", 0) + counts.get("surprised", 0)
        + counts.get("angry", 0) + counts.get("sad", 0);
    }

    function reactionCountsValid(counts) {
      return reactionKeys(counts)
        && counts.get("upvote", 0) is int && counts.get("upvote", 0) >= 0
        && counts.get("funny", 0) is int && counts.get("funny", 0) >= 0
        && counts.get("love", 0) is int && counts.get("love", 0) >= 0
        && counts.get("surprised", 0) is int && counts.get("surprised", 0) >= 0
        && counts.get("angry", 0) is int && counts.get("angry", 0) >= 0
        && counts.get("sad", 0) is int && counts.get("sad", 0) >= 0;
    }

    // One write may add, switch, or remove a single reaction, so each
    // count moves by at most one and the total by at most one.
    function reactionDeltaValid(oldCounts, newCounts) {
      return math.abs(newCounts.get("upvote", 0) - oldCounts.get("upvote", 0)) <= 1
        && math.abs(newCounts.get("funny", 0) - oldCounts.get("funny", 0)) <= 1
        && math.abs(newCounts.get("love", 0) - oldCounts.get("love", 0)) <= 1
        && math.abs(newCounts.get("surprised", 0) - oldCounts.get("surprised", 0)) <= 1
        && math.abs(newCounts.get("angry", 0) - oldCounts.get("angry", 0)) <= 1
        && math.abs(newCounts.get("sad", 0) - oldCounts.get("sad", 0)) <= 1
        && reactionTotal(newCounts) - reactionTotal(oldCounts) >= -1
        && reactionTotal(newCounts) - reactionTotal(oldCounts) <= 1;
    }

    match /reactions/{pageKey} {
      allow get, list: if true;
      allow create: if reactionCountsValid(request.resource.data.counts)
        && reactionTotal(request.resource.data.counts) == 1;
      allow update: if reactionCountsValid(request.resource.data.counts)
        && reactionDeltaValid(
             resource.data.get("counts", {}),
             request.resource.data.counts,
           );
    }

    match /projects/{id}/comments/{commentId} {
      allow get, list: if resource != null
        && resource.data.get("approved", false) == true;
      allow create: if validLegacyComment();
    }

    match /articles/{uid}/comments/{commentId} {
      allow get, list: if resource != null
        && resource.data.get("approved", false) == true;
      allow create: if validLegacyComment();
    }

    match /comments/{commentId} {
      allow get, list: if resource != null
        && resource.data.get("approved", false) == true;
      allow create: if validComment();
    }
  }
}
```

## Moderation

Open the Firebase console → Firestore → `comments` collection and
filter `approved == false` (optionally sort by `dateAdded`). Every new
comment across all projects and notes appears there. Set `approved` to
`true` to publish it, or delete the doc to discard it. The site
revalidates every 60s.

Legacy comments still live under `projects/{id}/comments` and
`articles/{uid}/comments`; they are already approved and need no
moderation.

## App Check

1. In Google Cloud console → Security → Fraud Defense (reCAPTCHA
   Enterprise), create a score-based Web key for `iamsainikhil.com`
   (no checkbox challenge). Classic v3 keys are deprecated; the app
   uses `ReCaptchaEnterpriseProvider`, so an Enterprise key is required.
2. Firebase console → App Check → register the web app with the
   reCAPTCHA Enterprise provider, using that key.
3. Add the same key as `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` in Vercel and
   redeploy. The client initializes App Check from it
   (`src/lib/firebase/client.ts`), in the browser only, and skips it
   when the key is empty.
4. Watch App Check metrics, then enforce it for Firestore.

Enforce only after the code is wired, or the site's Firestore calls will
start failing.
