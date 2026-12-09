import type { Metadata } from "next";
import styles from "@/styles/path.module.css";
import { Arrival } from "@/components/arrival";
import { SiteFooter } from "@/components/site-footer";
import { CONTACT_LABEL, whatsappHref } from "@/content/contact";
import { FOUNDERS } from "@/content/founders";
import { Intro, CtaLine } from "./intro";

/*
 * /speaking - "I want you to speak at my event".
 *
 * First real path page. Static, server-rendered, complete on its own: someone
 * arriving here from a search result or a forwarded link gets the whole thing
 * with no chooser and no boot, per ROUTER-BRIEF section 2 point 3.
 *
 * COPY PROVENANCE, because this matters more than the design:
 *   - The stage paragraph and both founder bios are FISH'S OWN WORDS, carried
 *     verbatim from a6d4dd2. Do not edit, tighten or "improve" them.
 *   - "Both of us are in every room.", "Tell us about the room." and the
 *     CtaLine were Claude's wording, APPROVED BY FISH 2026-12-09 ("Ship them
 *     as they are"). Treat them as his copy now.
 *   - The stage list is DELIBERATELY UNPOPULATED. See the note above it.
 */


export const metadata: Metadata = {
  title: "Speaking - Test Tube Marketing",
  description:
    "We're often invited to speak at events, both in the UK and abroad, and share what's working right now in the world of marketing and AI.",
  // Stays out of the index until Fish's real copy lands.
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div className={styles.page}>
      <Arrival />

      {/* ---------- hero ---------- */}
      <header className={`${styles.hero} ${styles.heroFlush}`}>
        <div className={`${styles.container} ${styles.heroInner}`}>
          <p className={styles.sys}>
            <span>// from the stage</span>
          </p>

          {/* Fish's headline, verbatim, 2026-12-08. The bracket is a smaller
              italic subhead (Fish, 2026-12-09), kept inside the h1 so the
              heading still reads as one line to search and screen readers. */}
          <h1 className={`${styles.display} ${styles.heroHead}`}>
            Book us to speak to your next event{" "}
            <span className={styles.heroSub}>(we rarely get any complaints)</span>
          </h1>

          {/* Fish's copy, personalised. See intro.tsx for provenance. */}
          <Intro />
        </div>

        <figure className={styles.heroShot}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/founders/two-shot-stage.jpg"
            alt="Nick Fisher and Adam Ashburn on stage at an Education and Coaching Academy event, both holding microphones in front of an ECA backdrop"
            width={2000}
            height={1148}
          />
        </figure>
      </header>

      <main>
        {/* ---------- how it works ---------- */}
        {/*
         * Fish's copy, verbatim, 2026-12-08 (label "how it works" replaced
         * "what it costs"). "Othertimes" is his spelling; do not correct it
         * without his say. "click here" goes to the retainer page.
         */}
        <section className={styles.band} aria-labelledby="ask-h">
          <div className={styles.container}>
            <p className={styles.sys}>
              <span>// how it works</span>
            </p>
            <h2 className={styles.srOnly} id="ask-h">
              Booking us to speak
            </h2>
            <div className={styles.askBody}>
              <p className={styles.ask}>
                We&apos;re often invited to speak at events, both in the UK and
                abroad, and share what&apos;s working right now in the world of
                marketing and AI.
              </p>
              <p className={styles.ask}>
                Sometimes they&apos;re small stages or workshops for a team.
                Othertimes, it&apos;s in front of 500+ entrepreneurs looking to
                grow their businesses.
              </p>
              {/* Bold at Fish's request, 2026-12-09. */}
              <p className={styles.ask}>
                <strong className={styles.askBold}>
                  We love doing both. And we&apos;re always open to having a
                  chat about speaking at your event, especially if it&apos;s
                  somewhere we feel we can add huge amounts of value.
                </strong>
              </p>
              <p className={styles.ask}>
                We never sell from the stage and our fee starts from{" "}
                <strong className={styles.figure}>&pound;12k</strong>{" "}
                plus expenses. If you&apos;d rather explore having us on retainer in
                your business,{" "}
                <a className={styles.inlineLink} href="/marketing-leadership">
                  click here
                </a>{" "}
                to find out how that works.
              </p>
            </div>
          </div>
        </section>

        {/*
         * The rooms / stage list section was CUT by Fish 2026-12-08 for launch
         * (no verified list beyond ECA). Recover it from git (commit 480edda)
         * if he supplies real stages later. Never populate it by guessing.
         */}

        {/* ---------- who actually turns up ---------- */}
        {/*
         * Both bios verbatim from a6d4dd2. Adam owns the Expert Empires /
         * Vaynerchuk / Cardone story; Fish's bio has none of it. That split is
         * a locked fact and must not drift.
         */}
        <section className={styles.band} aria-labelledby="who-h">
          <div className={styles.container}>
            <p className={styles.sys}>
              <span>// who turns up</span>
            </p>
            <h2 className={styles.h2} id="who-h">
              Both of us are in every room.
            </h2>

            <div className={styles.who}>
              {FOUNDERS.map((f) => (
                <article className={styles.person} key={f.key}>
                  <figure className={styles.portrait}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={f.photo}
                      alt={f.alt}
                      width={f.width}
                      height={f.height}
                    />
                  </figure>
                  <div className={styles.nameBar}>
                    <h3 className={styles.h3}>{f.name}</h3>
                    <span className={styles.role}>{f.role}</span>
                  </div>
                  <p className={styles.bio}>{f.bio}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- cta ---------- */}
        <section
          className={`${styles.band} ${styles.night}`}
          aria-labelledby="cta-h"
        >
          <div className={styles.container}>
            <p className={styles.sys}>
              <span>// next</span>
            </p>
            {/* Claude's wording, approved by Fish 2026-12-09. */}
            <h2 className={`${styles.h2} ${styles.ctaHead}`} id="cta-h">
              Tell us about the room.
            </h2>
            <CtaLine />
            <div className={styles.ctaRow}>
              <a className={styles.book} href={whatsappHref("the speaking page")}>
                <span aria-hidden="true">&gt;</span> {CONTACT_LABEL}
              </a>
              <p className={styles.ctaNote}>
                // from &pound;12k plus expenses
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
