"use client";

import { useState } from "react";
import { useVisitor } from "@/personalisation/use-visitor";
import styles from "@/styles/path.module.css";

/*
 * The waitlist. Fish 2026-12-09: the form emails him and Ad, nothing is
 * stored (same setup as the filming day form). Name and company are filled
 * in from the terminal if the visitor gave them. Field labels and messages
 * were Claude's, APPROVED BY FISH 2026-12-10 ("Rest of the copy is fine");
 * treat as his copy now.
 */

type State =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent"; first: string }
  | { kind: "error"; message: string };

export function WaitlistForm() {
  const visitor = useVisitor();
  const [state, setState] = useState<State>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "send failed");
      setState({
        kind: "sent",
        first: String(data.name || "").trim().split(/\s+/)[0],
      });
    } catch (err) {
      const message =
        err instanceof Error && err.message !== "send failed" ? err.message : "";
      setState({ kind: "error", message });
    }
  }

  if (state.kind === "sent") {
    return (
      <div className={styles.formDone} role="status">
        <p className={styles.formDoneTitle}>
          You&apos;re on the list{state.first ? `, ${state.first}` : ""}.
        </p>
        <p>We&apos;ll be in touch as soon as a space opens.</p>
      </div>
    );
  }

  // Keyed on readiness so the terminal's name lands in the fields once
  // sessionStorage has been read (defaultValue only applies on mount).
  return (
    <form
      className={styles.form}
      onSubmit={onSubmit}
      key={visitor.ready ? "ready" : "cold"}
    >
      <div className={styles.field}>
        <label htmlFor="wl-name">Your name</label>
        <input
          id="wl-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          maxLength={120}
          defaultValue={visitor.name}
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="wl-company">Business</label>
        <input
          id="wl-company"
          name="company"
          type="text"
          autoComplete="organization"
          required
          maxLength={160}
          defaultValue={visitor.company}
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="wl-email">Email</label>
        <input
          id="wl-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={200}
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="wl-phone">
          Mobile <span className={styles.optional}>optional</span>
        </label>
        <input
          id="wl-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          maxLength={40}
        />
      </div>
      <div className={`${styles.field} ${styles.fieldWide}`}>
        <label htmlFor="wl-note">
          Anything we should know? <span className={styles.optional}>optional</span>
        </label>
        <textarea id="wl-note" name="note" rows={3} maxLength={2000} />
      </div>
      {/* Honeypot: hidden from people, filled in by bots. */}
      <div className={styles.hp} aria-hidden="true">
        <label htmlFor="wl-website">Website</label>
        <input
          id="wl-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <div className={`${styles.fieldWide} ${styles.ctaRow}`}>
        <button
          type="submit"
          className={styles.book}
          disabled={state.kind === "sending"}
        >
          <span aria-hidden="true">&gt;</span>{" "}
          {state.kind === "sending" ? "Sending..." : "Join the waitlist"}
        </button>
        {state.kind === "error" && (
          <p className={styles.formErr} role="alert">
            {state.message || "That didn't send."} Try again, or email
            bigfish@testtubemarketing.com.
          </p>
        )}
      </div>
    </form>
  );
}
