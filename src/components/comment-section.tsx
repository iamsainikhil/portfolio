"use client";

import { useRef, useState } from "react";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  commentAvatar,
  serializeAvatarOptions,
  type AvatarOptions,
  type AvatarStyleKey,
} from "@/lib/avatar";
import { AvatarPicker } from "@/components/avatar-picker";
import { timestampDocId } from "@/lib/doc-id";
import { db, isFirebaseConfigured } from "@/lib/firebase/client";
import type { Comment } from "@/lib/firebase/types";

// Bots submit instantly; humans take a few seconds to type.
const MIN_SUBMIT_MS = 4000;
// One comment per browser per minute.
const COOLDOWN_MS = 60_000;
const COOLDOWN_KEY = "last-comment";

function formatDate(value?: string | null): string {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
}

// Shared comments block for project and note pages. Comments land in
// `<path>/comments` with approved: false and only render after moderation.
export function CommentSection({
  path,
  comments,
}: {
  path: string;
  comments: Comment[];
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [error, setError] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  // Controlled only to preview the commenter's avatar live.
  const [namePreview, setNamePreview] = useState("");
  const [avatarStyle, setAvatarStyle] =
    useState<AvatarStyleKey>("notionists");
  // null means "derive the seed from the name until shuffled".
  const [avatarSeed, setAvatarSeed] = useState<string | null>(null);
  const [avatarOptions, setAvatarOptions] = useState<AvatarOptions>({});
  const mountedAt = useRef(Date.now());

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!db) return;
    // Capture the form before awaiting: React clears currentTarget.
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    // Honeypot: hidden from humans, filled by naive bots.
    const honeypot = String(formData.get("website") ?? "");

    setError(null);
    if (honeypot) {
      // Pretend success so the bot gets no signal.
      setStatus("sent");
      setNamePreview("");
      setAvatarSeed(null);
      setAvatarOptions({});
      form.reset();
      return;
    }
    if (Date.now() - mountedAt.current < MIN_SUBMIT_MS) {
      setError("That was quick. Give it a moment and try again.");
      return;
    }
    try {
      const last = Number(window.localStorage.getItem(COOLDOWN_KEY) ?? 0);
      if (Date.now() - last < COOLDOWN_MS) {
        setError("You just commented. Wait a minute before sending another.");
        return;
      }
    } catch {
      // Storage unavailable: skip the client-side cooldown.
    }
    if (name.length < 2 || message.length < 3) {
      setError("Add your name and a slightly longer message.");
      return;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("That email doesn’t look right.");
      return;
    }

    setStatus("sending");
    try {
      // Timestamp id (legacy Angular format) plus a short suffix so two
      // comments in the same second cannot overwrite each other.
      const commentId = `${timestampDocId(new Date(), {
        seconds: true,
      })}-${Math.random().toString(36).slice(2, 6)}`;
      // One top-level collection keeps moderation to a single query;
      // pagePath ties each comment back to its project or note.
      await setDoc(doc(db, "comments", commentId), {
        pagePath: path,
        name: name.slice(0, 80),
        email: email.slice(0, 120),
        message: message.slice(0, 2000),
        approved: false,
        dateAdded: serverTimestamp(),
        avatarStyle,
        avatarSeed: (avatarSeed || name).slice(0, 80),
        avatarOptions: serializeAvatarOptions(avatarOptions),
      });
      try {
        window.localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
      } catch {
        // Storage unavailable: nothing to remember.
      }
      setStatus("sent");
      setNamePreview("");
      setAvatarSeed(null);
      setAvatarOptions({});
      form.reset();
    } catch (submitError) {
      console.error("[comments] submit failed:", submitError);
      setStatus("error");
    }
  }

  return (
    <section aria-labelledby="comments-heading" className="mt-14">
      <h2
        id="comments-heading"
        className="border-b border-ink/15 pb-4 font-display text-2xl font-bold text-ink"
      >
        {comments.length} {comments.length === 1 ? "Comment" : "Comments"}
      </h2>

      <div className="mt-6 flex gap-4">
        <AvatarPicker
          styleKey={avatarStyle}
          seed={avatarSeed}
          name={namePreview}
          options={avatarOptions}
          onStyleChange={(key) => {
            setAvatarStyle(key);
            // Option keys differ per style.
            setAvatarOptions({});
          }}
          onSeedChange={setAvatarSeed}
          onOptionChange={(key, value) =>
            setAvatarOptions((current) => {
              const next = { ...current };
              if (value === null) delete next[key];
              else next[key] = value;
              return next;
            })
          }
        />
        <div className="min-w-0 flex-1">
          {!isFirebaseConfigured ? (
            <p className="rounded-2xl border border-dashed border-ink/20 p-4 text-sm text-muted-foreground">
              Comments light up once the Firebase env vars from `.env.example`
              are set.
            </p>
          ) : (
            <form onSubmit={handleSubmit}>
              <Label htmlFor="comment-message" className="sr-only">
                Comment
              </Label>
              <Textarea
                id="comment-message"
                name="message"
                required
                rows={expanded ? 4 : 1}
                maxLength={2000}
                placeholder="Say something"
                onFocus={() => setExpanded(true)}
                className="min-h-14 resize-none rounded-3xl border-ink/20 bg-cream px-4 py-3.5"
              />

              {expanded ? (
                <>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <div className="grid gap-1.5">
                      <Label htmlFor="comment-name" className="sr-only">
                        Name
                      </Label>
                      <Input
                        id="comment-name"
                        name="name"
                        required
                        maxLength={80}
                        autoComplete="name"
                        placeholder="Name"
                        value={namePreview}
                        onChange={(event) => setNamePreview(event.target.value)}
                        className="min-h-11 rounded-full border-ink/20 bg-cream px-4"
                      />
                    </div>
                    <div className="grid gap-1.5">
                      <Label htmlFor="comment-email" className="sr-only">
                        Email (optional, never shown)
                      </Label>
                      <Input
                        id="comment-email"
                        name="email"
                        type="email"
                        maxLength={120}
                        autoComplete="email"
                        placeholder="Email (optional, never shown)"
                        className="min-h-11 rounded-full border-ink/20 bg-cream px-4"
                      />
                    </div>
                  </div>

                  {/* Honeypot: hidden from people, irresistible to bots. */}
                  <div className="hidden" aria-hidden="true">
                    <Label htmlFor="comment-website">Website</Label>
                    <Input
                      id="comment-website"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-muted-foreground">
                      Comments are reviewed before they appear.
                    </p>
                    <Button
                      type="submit"
                      disabled={status === "sending"}
                      className="min-h-10 gap-2 rounded-full bg-terracotta px-5 text-sm font-semibold text-bone hover:bg-clay dark:text-[#140c0a]"
                    >
                      {status === "sending" ? "Posting…" : "Post"}
                      <Send className="size-4" aria-hidden="true" />
                    </Button>
                  </div>
                </>
              ) : null}

              {status === "sent" ? (
                <p className="mt-3 text-sm font-medium text-moss">
                  Thanks. Your comment is awaiting review.
                </p>
              ) : null}
              {status === "error" ? (
                <p className="mt-3 text-sm font-medium text-destructive">
                  Could not post. Please try again.
                </p>
              ) : null}
              {error ? (
                <p className="mt-3 text-sm font-medium text-destructive">
                  {error}
                </p>
              ) : null}
            </form>
          )}
        </div>
      </div>

      {comments.length ? (
        <ul className="mt-10 grid gap-8">
          {comments.map((comment) => (
            <li key={comment.id} className="flex gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={commentAvatar(comment)}
                alt=""
                width={36}
                height={36}
                className="size-9 shrink-0 rounded-full"
              />
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-semibold text-ink">
                    {comment.name}
                  </span>
                  {comment.dateAdded ? (
                    <span className="text-xs text-muted-foreground">
                      {formatDate(comment.dateAdded)}
                    </span>
                  ) : null}
                </div>
                <p className="mt-1.5 leading-7 text-ink/85">
                  {comment.message}
                </p>
              </div>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
