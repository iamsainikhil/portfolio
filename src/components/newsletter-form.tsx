"use client";

import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { db, isFirebaseConfigured } from "@/lib/firebase/client";

/**
 * Newsletter signup writing to the Firestore `subscribers` collection
 * the Angular app already used ({email, productSubscribed,
 * dateSubscribed}). Location enrichment from the old service is not
 * carried over.
 */
export function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!db) return;
    const email = String(new FormData(event.currentTarget).get("email") ?? "");
    setStatus("sending");
    try {
      await addDoc(collection(db, "subscribers"), {
        email,
        productSubscribed: "portfolio-notes",
        dateSubscribed: serverTimestamp(),
      });
      setStatus("sent");
      event.currentTarget.reset();
    } catch (error) {
      console.error("[newsletter] subscribe failed:", error);
      setStatus("error");
    }
  }

  if (!isFirebaseConfigured) {
    return (
      <p className="text-sm text-muted-foreground">
        Newsletter signup activates once Firebase env vars are configured.
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-md flex-col gap-3 sm:flex-row"
    >
      <Input
        type="email"
        name="email"
        required
        autoComplete="email"
        placeholder="your@email.com"
        aria-label="Email address"
        className="min-h-12 flex-1 rounded-full border-ink/20 bg-paper px-5 text-ink"
      />
      <Button
        type="submit"
        disabled={status === "sending"}
        className="min-h-12 rounded-full bg-terracotta px-6 text-sm font-semibold text-paper hover:bg-clay"
      >
        {status === "sending" ? "Joining…" : "Subscribe"}
        <ArrowUpRight className="ml-2 size-4" data-icon="inline-end" />
      </Button>
      {status === "sent" ? (
        <p className="w-full text-sm font-medium text-moss">
          You’re on the list — welcome.
        </p>
      ) : null}
      {status === "error" ? (
        <p className="w-full text-sm font-medium text-destructive">
          Could not subscribe just now — please try again.
        </p>
      ) : null}
    </form>
  );
}
