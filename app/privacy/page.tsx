import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy | Yard Year",
  description: "What Yard Year collects on its waitlist and how it's used.",
};

// Contact address for privacy requests. Make sure this inbox exists before launch.
const CONTACT = "hello@yardyear.com";

export default function Privacy() {
  return (
    <>
      <div className="doc-top">
        <nav className="top">
          <Link href="/" className="brand"><span className="mark" aria-hidden="true" />Yard Year</Link>
          <Link href="/#join" className="nav-cta">Join the waitlist</Link>
        </nav>
      </div>
      <main className="doc">
        <h1>Privacy</h1>
        <p className="muted">Last updated December 2, 2026</p>

        <h2>What we collect</h2>
        <p>When you join the waitlist we store:</p>
        <ul>
          <li>Your email address</li>
          <li>Your ZIP code</li>
          <li>Your grass type, if you pick one</li>
          <li>The date you signed up and which form you used</li>
        </ul>
        <p>We don&apos;t ask for your name or street address on the waitlist.</p>

        <h2>How we use it</h2>
        <ul>
          <li>To invite you to the beta when it opens in your area</li>
          <li>To send occasional updates about Yard Year</li>
          <li>To decide which regions to launch next, using ZIP codes and grass types in aggregate</li>
        </ul>
        <p>We don&apos;t sell or rent your information.</p>

        <h2>Where it&apos;s stored</h2>
        <p>
          The site is hosted on Vercel, and waitlist signups are collected through Formspree. Those
          providers process the data on our behalf.
        </p>

        <h2>Removing your information</h2>
        <p>
          To be removed from the waitlist, email <a href={`mailto:${CONTACT}`}>{CONTACT}</a> from the
          address you signed up with, and we&apos;ll delete your entry. Every update email will also
          include an unsubscribe link.
        </p>

        <h2>Changes</h2>
        <p>If this policy changes, we&apos;ll update the date above. The beta app will have its own, fuller policy.</p>
      </main>
    </>
  );
}
