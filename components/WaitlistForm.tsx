"use client";

import { useId, useState } from "react";
import { EMAIL_RE, FORMSPREE_ENDPOINT, GRASS_OPTIONS, ZIP_RE, isFloridaZip } from "@/lib/waitlist";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "done"; florida: boolean } | { kind: "error"; msg: string };

export default function WaitlistForm({ source }: { source: string }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [zip, setZip] = useState("");
  const [grass, setGrass] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) return setStatus({ kind: "error", msg: "Enter a valid email address." });
    if (!ZIP_RE.test(zip.trim())) return setStatus({ kind: "error", msg: "Enter a 5-digit ZIP code." });
    setStatus({ kind: "sending" });
    const florida = isFloridaZip(zip.trim());
    const grassLabel = GRASS_OPTIONS.find((g) => g.value === grass)?.label ?? "Not sure";
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          zip: zip.trim(),
          grass: grassLabel,
          florida: florida ? "yes" : "no",
          source,
          _subject: `Yard Year waitlist: ${zip.trim()}${florida ? " (Florida)" : ""}`,
          _gotcha: company,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) setStatus({ kind: "done", florida });
      else setStatus({ kind: "error", msg: data?.errors?.[0]?.message || "Something went wrong. Try again." });
    } catch {
      setStatus({ kind: "error", msg: "Couldn't reach the server. Check your connection and try again." });
    }
  }

  if (status.kind === "done") {
    return (
      <div className="form-done" role="status">
        <p className="done-title">You&apos;re on the list.</p>
        <p>
          {status.florida
            ? "The beta starts in Florida, so you'll be one of the first invited. Watch your inbox."
            : "We're starting in Florida and adding regions one at a time. We'll email you when your area opens."}
        </p>
      </div>
    );
  }

  return (
    <form className="wl" onSubmit={submit} noValidate>
      <div className="wl-row">
        <div className="wl-field wl-email">
          <label htmlFor={`${id}-email`}>Email</label>
          <input id={`${id}-email`} type="email" autoComplete="email" required value={email}
            onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        </div>
        <div className="wl-field wl-zip">
          <label htmlFor={`${id}-zip`}>ZIP code</label>
          <input id={`${id}-zip`} inputMode="numeric" autoComplete="postal-code" maxLength={5} required value={zip}
            onChange={(e) => setZip(e.target.value.replace(/\D/g, ""))} placeholder="33801" />
        </div>
        <div className="wl-field wl-grass">
          <label htmlFor={`${id}-grass`}>Grass type</label>
          <select id={`${id}-grass`} value={grass} onChange={(e) => setGrass(e.target.value)}>
            {GRASS_OPTIONS.map((g) => (
              <option key={g.value} value={g.value}>{g.label}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor={`${id}-company`}>Company</label>
        <input id={`${id}-company`} tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
      </div>
      <button type="submit" disabled={status.kind === "sending"}>
        {status.kind === "sending" ? "Adding you…" : "Join the waitlist"}
      </button>
      <p className={status.kind === "error" ? "wl-msg err" : "wl-msg"} aria-live="polite">
        {status.kind === "error" ? status.msg : "Free beta. Just your email and ZIP. No spam."}
      </p>
    </form>
  );
}
