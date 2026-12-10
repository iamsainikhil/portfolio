"use client";

import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db, isFirebaseConfigured } from "@/lib/firebase/client";

/**
 * Writes to the same `contact` collection the Angular contact service
 * used. Unlike the old service, this does not enrich submissions with
 * ipinfo.io location data (privacy + no extra third-party call) —
 * re-add it deliberately if you want it back.
 */
export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!db) return;
    const formData = new FormData(event.currentTarget);
    setStatus("sending");
    try {
      await addDoc(collection(db, "contact"), {
        name: String(formData.get("name") ?? ""),
        email: String(formData.get("email") ?? ""),
        message: String(formData.get("message") ?? ""),
        dateAdded: serverTimestamp(),
      });
      setStatus("sent");
      event.currentTarget.reset();
    } catch (error) {
      console.error("[contact] submit failed:", error);
      setStatus("error");
    }
  }

  if (!isFirebaseConfigured) {
    return (
      <p className="rounded-xl border border-dashed border-neutral-800 p-6 text-sm text-neutral-500">
        Contact form is not wired up yet — set the Firebase env vars from
        `.env.example` to enable it.
      </p>
    );
  }

  const inputClass =
    "mt-1 w-full rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm text-neutral-100 placeholder:text-neutral-600 focus:border-neutral-500 focus:outline-none";

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <div>
        <label htmlFor="contact-name" className="text-sm text-neutral-300">
          Name
        </label>
        <input id="contact-name" name="name" required className={inputClass} />
      </div>
      <div>
        <label htmlFor="contact-email" className="text-sm text-neutral-300">
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="contact-message" className="text-sm text-neutral-300">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          className={inputClass}
        />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="justify-self-start rounded-full bg-neutral-100 px-5 py-2 text-sm font-medium text-neutral-950 transition-opacity disabled:opacity-50"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "sent" ? (
        <p className="text-sm text-emerald-400">Message sent. Thank you!</p>
      ) : null}
      {status === "error" ? (
        <p className="text-sm text-red-400">
          Could not send — please try again.
        </p>
      ) : null}
    </form>
  );
}
