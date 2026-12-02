import Link from "next/link";
import WaitlistForm from "@/components/WaitlistForm";
import YearWheel from "@/components/YearWheel";

const SAMPLE = [
  { tag: "feed", title: "First feeding of the year", body: "Up to 1 lb of nitrogen per 1,000 sq ft. For a 15-0-15 bag on your 4,200 sq ft lawn: 28 lb." },
  { tag: "pest", title: "Start checking for chinch bugs", body: "Look at yellow, dry-looking patches in full sun near the driveway. Part the grass at the edge and look for tiny black insects." },
  { tag: "mow", title: "Mow weekly at 3.5 to 4 inches", body: "Leave the clippings. They return nitrogen to the soil." },
  { tag: "water", title: "Water only when it wilts", body: "1/2 to 3/4 inch on your allowed days. Folded, blue-gray blades mean it's time." },
];

const STEPS = [
  { n: "1", title: "Tell us where you are", body: "Your ZIP code and grass type set your climate, your timing and the fertilizer rules where you live." },
  { n: "2", title: "Map your yard", body: "Trace your lawn on a satellite view to get its square footage, and add a few photos." },
  { n: "3", title: "Follow the plan", body: "Each month you get the tasks for your yard, with a reminder when the timing matters." },
];

const FEATURES = [
  { title: "Photo check", body: "Take a picture of a problem spot. Get the likely cause, how sure we are, and a quick test to confirm it before you buy anything." },
  { title: "Exact fertilizer amounts", body: "Enter the numbers on the bag. Get the pounds of product for your lawn's real square footage." },
  { title: "Your local rules", body: "Fertilizer rules change by state, county and city. You see the ones that apply to you, with the source. Where we can't confirm one, we tell you who to call." },
  { title: "Timing that follows the weather", body: "Reminders are based on soil temperature and frost dates where you live, not a generic calendar." },
  { title: "Measure from above", body: "Trace your lawn on a satellite view. No tape measure, no guessing at square footage." },
  { title: "Nitrogen log", body: "Record what you put down and stay within the yearly amount recommended for your grass." },
];

const FAQ = [
  { q: "When does the beta start?", a: "We're building it now, starting with Florida homeowners. People on the waitlist get invited first." },
  { q: "I'm not in Florida. Should I sign up?", a: "Yes. Your ZIP code tells us where to go next. We add regions one at a time, and only after the local timing and rules are researched." },
  { q: "Is it free?", a: "The beta is free." },
  { q: "Which grasses does it cover?", a: "The Florida beta covers St. Augustine, Bahia, Zoysia, Bermuda and Centipede. Cool-season grasses like tall fescue and Kentucky bluegrass come with northern regions." },
  { q: "Where does the advice come from?", a: "From land-grant university extension services, like UF/IFAS in Florida. They research lawns in your climate, and their recommendations are public." },
  { q: "What do you do with my email?", a: "We use it to invite you to the beta and send occasional updates. We don't sell it." },
];

export default function Home() {
  return (
    <>
      <header className="hero">
        <nav className="top">
          <Link href="/" className="brand" aria-label="Yard Year home">
            <span className="mark" aria-hidden="true" />Yard Year
          </Link>
          <a href="#join" className="nav-cta">Join the waitlist</a>
        </nav>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Florida beta coming soon</p>
            <h1>A year-round plan for your lawn, built from your yard.</h1>
            <p className="lede">
              Yard Year uses photos and a satellite view of your yard to tell you what to do each month:
              when to feed, how much to use, what to watch for, and which local rules apply.
            </p>
            <div className="card" id="join">
              <WaitlistForm source="hero" />
            </div>
          </div>
          <div className="hero-art">
            <YearWheel />
            <p className="art-note">Sample year for St. Augustine in Central Florida. Yellow dots are feeding months.</p>
          </div>
        </div>
      </header>

      <main>
        <section className="band sample">
          <div className="wrap two">
            <div>
              <h2>Each month, a short list for your yard.</h2>
              <p className="lede-dark">
                Not a generic article. The tasks, amounts and timing are worked out from your grass,
                your lawn&apos;s size and the weather where you live.
              </p>
              <p className="small muted">Sample plan: St. Augustine in Lakeland, Florida, in April.</p>
            </div>
            <div className="phone" aria-label="Sample April plan">
              <div className="phone-head">
                <span>April</span>
                <span className="muted small">Growing season</span>
              </div>
              <ul className="tasks">
                {SAMPLE.map((t) => (
                  <li key={t.title}>
                    <span className={`tag tag-${t.tag}`}>{t.tag}</span>
                    <div>
                      <b>{t.title}</b>
                      <span>{t.body}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="band">
          <div className="wrap">
            <h2>How it works</h2>
            <ol className="steps">
              {STEPS.map((s) => (
                <li key={s.n}>
                  <span className="step-n" aria-hidden="true">{s.n}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="band tint">
          <div className="wrap">
            <h2>What the beta includes</h2>
            <div className="features">
              {FEATURES.map((f) => (
                <div key={f.title} className="feature">
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="band">
          <div className="wrap two">
            <div>
              <h2>Starting in Florida. Built for the whole country.</h2>
              <p>
                Lawn care depends on where you live. A St. Augustine lawn in Tampa and a fescue lawn in Ohio
                need different things in different months, under different rules. So we&apos;re launching one
                region at a time, starting with Florida, and adding areas once their timing and rules are researched.
              </p>
            </div>
            <div className="faq">
              {FAQ.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="band final">
          <div className="wrap narrow">
            <h2>Get on the list.</h2>
            <p className="lede">We&apos;ll invite you when the beta opens in your area.</p>
            <div className="card">
              <WaitlistForm source="footer" />
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-row">
          <span>© {new Date().getFullYear()} Yard Year · Built in Lakeland, Florida</span>
          <Link href="/privacy">Privacy</Link>
        </div>
      </footer>
    </>
  );
}
