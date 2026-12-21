# Engagement: reactions and comments

Shared by project and note pages. Everything is stored in Firestore; no
third-party comment widget.

## Data model

| Path | Shape | Who writes |
| --- | --- | --- |
| `reactions/{pageKey}` | `{ counts: { upvote, funny, love, surprised, angry, sad } }` | Any visitor, +1 per emoji |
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
   to `false`, `dateAdded` must be `request.time`, reactions can only
   increase by one.

What rules cannot do: rate-limit across clients or stop a determined bot
that respects the field rules. For that, add **App Check** (next
section). Until then, moderation is the backstop.

## Firestore rules

Merge these `match` blocks into the existing rules (do not replace them,
the site also reads `projects`, `about-card`, `contact`, and Prismic
content):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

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
          ["notionists", "avataaars-neutral", "thumbs", "bottts",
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

    match /reactions/{pageKey} {
      allow read: if true;
      allow create: if reactionKeys(request.resource.data.counts)
        && reactionTotal(request.resource.data.counts) == 1;
      allow update: if reactionKeys(request.resource.data.counts)
        && reactionTotal(request.resource.data.counts)
          == reactionTotal(resource.data.counts) + 1;
      allow delete: if false;
    }

    match /projects/{id}/comments/{commentId} {
      allow read: if resource.data.approved == true;
      allow create: if validComment();
      allow update, delete: if false;
    }

    match /articles/{uid}/comments/{commentId} {
      allow read: if resource.data.approved == true;
      allow create: if validComment();
      allow update, delete: if false;
    }

    match /comments/{commentId} {
      allow get, list: if true;
      allow create: if validComment();
      allow update, delete: if false;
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

## App Check (recommended next step)

1. Create a reCAPTCHA v3 site key at
   <https://www.google.com/recaptcha/admin/create>.
2. Firebase console → App Check → register the web app with reCAPTCHA v3.
3. Add `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` to the env. The client already
   initializes App Check from it (`src/lib/firebase/client.ts`), in the
   browser only, and skips it when the key is empty.
4. Watch App Check metrics, then enforce it for Firestore.

Enforce only after the code is wired, or the site's Firestore calls will
start failing.
