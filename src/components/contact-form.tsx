"use client";

import { useState } from "react";
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { db, isFirebaseConfigured } from "@/lib/firebase/client";

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/**
 * Writes to the same `contact` collection the Angular contact service
 * used, including its document-id format: `Month-Day-Year-Hours-Minutes`
 * (e.g. `December-10-2026-20-12`) via setDoc, instead of addDoc's
 * random auto-generated ids. A `-2`/`-3` suffix guards against two
 * messages in the same minute overwriting each other. Unlike the old
 * service, this does not enrich submissions with ipinfo.io location
 * data (privacy + no extra third-party call).
 * Rendered inside the paper card on the terracotta contact section.
 */
export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!db) return;
    // Capture the form element before the await: React clears
    // event.currentTarget once the synchronous handler yields, so
    // reading it afterwards (e.g. .reset()) throws and previously
    // turned successful writes into a false error state.
    const form = event.currentTarget;
    const formData = new FormData(form);
    setStatus("sending");
    try {
      const now = new Date();
      const baseId = `${MONTH_NAMES[now.getMonth()]}-${now.getDate()}-${now.getFullYear()}-${now.getHours()}-${now.getMinutes()}`;
      let docId = baseId;
      try {
        let suffix = 2;
        while ((await getDoc(doc(db, "contact", docId))).exists()) {
          docId = `${baseId}-${suffix}`;
          suffix += 1;
        }
      } catch {
        // Existence check best-effort only (rules may deny reads on
        // this collection); fall through with the base id.
        docId = baseId;
      }
      await setDoc(doc(db, "contact", docId), {
        name: String(formData.get("name") ?? ""),
        email: String(formData.get("email") ?? ""),
        message: String(formData.get("message") ?? ""),
        dateAdded: serverTimestamp(),
      });
      setStatus("sent");
      form.reset();
    } catch (error) {
      console.error("[contact] submit failed:", error);
      setStatus("error");
    }
  }

  if (!isFirebaseConfigured) {
    return (
      <p className="rounded-2xl border border-dashed border-ink/20 p-5 text-sm text-muted-foreground">
        The contact form lights up once the Firebase env vars from
        `.env.example` are set, meanwhile, email works.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="contact-name" className="text-ink">
          Name
        </Label>
        <Input
          id="contact-name"
          name="name"
          required
          autoComplete="name"
          className="min-h-11 rounded-full border-ink/20 bg-cream/70 px-4 text-ink"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="contact-email" className="text-ink">
          Email
        </Label>
        <Input
          id="contact-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="min-h-11 rounded-full border-ink/20 bg-cream/70 px-4 text-ink"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="contact-message" className="text-ink">
          Message
        </Label>
        <Textarea
          id="contact-message"
          name="message"
          required
          rows={4}
          className="rounded-3xl border-ink/20 bg-cream/70 px-4 py-3 text-ink"
        />
      </div>
      <Button
        type="submit"
        disabled={status === "sending"}
        className="mt-1 min-h-12 justify-self-start rounded-full bg-terracotta px-6 text-sm font-semibold text-bone dark:text-[#140c0a] hover:bg-clay"
      >
        {status === "sending" ? "Sending…" : "Send message"}
        <ArrowUpRight className="ml-2 size-4" data-icon="inline-end" />
      </Button>
      {status === "sent" ? (
        <p className="text-sm font-medium text-moss">
          Message sent. Thank you, I’ll be in touch.
        </p>
      ) : null}
      {status === "error" ? (
        <p className="text-sm font-medium text-destructive">
          Could not send. Please try again or use email.
        </p>
      ) : null}
    </form>
  );
}
