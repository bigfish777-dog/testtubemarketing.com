import type { Metadata } from "next";
import styles from "@/styles/path.module.css";
import { Arrival } from "@/components/arrival";
import { SiteFooter } from "@/components/site-footer";
import { PRICING, PRICING_FOOTNOTE } from "@/content/proof";
import { Intro } from "./intro";
import { WaitlistForm } from "./waitlist-form";

/*
 * /work-with-us - "I'm after someone to run my marketing".
 *
 * Was /marketing-leadership until 2026-12-09. Fish, voice note that day:
 * "Marketing Leadership, which sounds like a rubbish name", the old headline
 * and the "// the offer" label were "a weird frame", the "we used to sell big
 * retainers" section "feels very AI-generated", the page needed imagery, and
 * the ask is now a WAITLIST: not taking on new clients, first refusal for
 * people on the list. The old address redirects here (next.config.ts).
 *
 * COPY PROVENANCE:
 *   - H1 and the hero intro (intro.tsx): FISH'S COPY, verbatim, his amends
 *     sent 2026-12-10. They replaced the 2026-12-09 pick ("No silver bullet.
 *     No clever AI strategy...") and Claude's draft intro. "for" added
 *     to "taken care of for you" at Fish's request, 2026-12-10.
 *   - Waitlist paragraphs: Fish's own words from that broadcast, adapted only
 *     to sit on a page (dates made absolute, "drop me a reply" became the form).
 *   - "Busy quarter, bigger invoice..." is carried from his earlier copy.
 *   - Every price is verbatim from src/content/proof.ts, confirmed by Fish
 *     2026-12-09. There is no full-day figure and one must never be invented.
 *   - Everything else on this page was Claude's, APPROVED BY FISH 2026-12-10
 *     ("Rest of the copy is fine"); treat as his copy now.
 */

export const metadata: Metadata = {
  title: "Work with us - Test Tube Marketing",
  description:
    "No silver bullets. No big promises that never get met. Just your marketing taken care of for you, and clear communication so you always know what's happening.",
  // Out of the index until launch, same as the other path pages.
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div className={styles.page}>
      <Arrival />

      {/* ---------- hero ---------- */}
      <header className={`${styles.hero} ${styles.heroFlush}`}>
        <div className={`${styles.container} ${styles.heroInner}`}>
          <h1 className={`${styles.display} ${styles.heroHead} ${styles.heroLong}`}>
            No silver bullets. No big promises that never get met. Just your
            marketing taken care of for you, and clear communication so you always
            know what&apos;s happening.
          </h1>

          <Intro />
        </div>

        <figure className={styles.heroShot}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/work-with-us/table-wide.jpg"
            alt="Nick Fisher and Adam Ashburn sat across a table from each other, mid-conversation"
            width={2400}
            height={1602}
          />
        </figure>
      </header>

      <main>
        {/* ---------- how we work ---------- */}
        {/* Prose: FISH'S COPY, verbatim, 2026-12-10. The h2 and the two lists
            below were Claude's, approved by Fish 2026-12-10. */}
        <section className={styles.band} aria-labelledby="how-h">
          <div className={styles.container}>
            <p className={styles.sys}>
              <span>// how we work</span>
            </p>
            <h2 className={styles.h2} id="how-h">
              A monthly fee for us. A price for each piece of work.
            </h2>

            <div className={styles.prose}>
              <p>
                Most agencies charge a whopping big monthly fee with everything
                built in. We used to do the same, and it was lovely in a busy
                month. But when things are quiet or you&apos;re on holiday, or
                between launches, it can feel like you&apos;re paying a lot of
                money for not much &lsquo;stuff&rsquo;.
              </p>
              <p>
                <strong className={styles.askBold}>
                  So we decided to do things a little differently.
                </strong>
              </p>
              <p>
                Our retainer now covers getting us in your business - our time,
                our thinking, and a plan that we&apos;re accountable for.
              </p>
              <p>
                But the &lsquo;deliverables&rsquo; or work we do is quoted and
                billed separately, if and when you need it.
              </p>
              <p>
                <em>
                  Busy quarter, bigger invoices, lots of stuff out the door.
                  Slow month, small invoice, and no questioning what you&apos;ve
                  actually paid for.
                </em>
              </p>
              <p>
                It gives you the flexibility to have us take care of the
                projects you want done, but also have us work with your existing
                team where that makes more sense.
              </p>
            </div>

            <div className={styles.photoPair}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/work-with-us/table-b.jpg"
                alt="One of the founders talking with his hands across the table"
                width={1600}
                height={1068}
                loading="lazy"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/work-with-us/table-c.jpg"
                alt="The other founder answering, from the opposite side of the table"
                width={1600}
                height={1068}
                loading="lazy"
              />
            </div>

            <div className={styles.rooms}>
              <div className={styles.room}>
                <p className={styles.roomLabel}>The monthly fee</p>
                <h3 className={styles.h3}>What you get every month.</h3>
                <ul className={styles.roomList}>
                  <li>
                    <strong>Four planning sessions a year, in person.</strong>{" "}
                    A full day to set the year, then a half-day every quarter to
                    look back at the last 90 days and plan the next 90. At our
                    place or yours.
                  </li>
                  <li>
                    <strong>Us, whenever you need us.</strong>{" "}WhatsApp, voice
                    notes, calls. No waiting for a monthly meeting.
                  </li>
                  <li>
                    <strong>Someone holding you to the plan.</strong>{" "}We chase
                    it, and we&apos;ll tell you when you&apos;re drifting off it.
                  </li>
                  <li>
                    <strong>The small stuff.</strong>{" "}The tweaks, the
                    gut-checks and the &ldquo;should we do this?&rdquo; questions
                    are all included.
                  </li>
                </ul>
              </div>

              <div className={styles.room}>
                <p className={styles.roomLabel}>The work</p>
                <h3 className={styles.h3}>Priced one piece at a time.</h3>
                <ul className={styles.roomList}>
                  <li>
                    Ad campaigns, video shoots, landing pages, funnels, print and
                    launches.
                  </li>
                  <li>
                    Every piece is quoted before it starts, so you always know
                    the price.
                  </li>
                  <li>
                    You&apos;re welcome to take any quote of ours out to tender.
                    We&apos;ll still help you weigh up the bids, because
                    we&apos;re on your side of the table.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- what it costs ---------- */}
        {/* Every figure verbatim. No full-day figure exists; never invent one. */}
        <section
          className={`${styles.band} ${styles.night}`}
          aria-labelledby="cost-h"
        >
          <div className={styles.container}>
            <p className={styles.sys}>
              <span>// what it costs</span>
            </p>
            <h2 className={`${styles.h2} ${styles.ctaHead}`} id="cost-h">
              What it costs.
            </h2>
            <p className={styles.priceSupport}>
              We hate when businesses hide their pricing (and the stats show
              we&apos;re not alone). So here&apos;s exactly what having us
              inside your business looks like commercially.
            </p>

            <ul className={styles.ledger}>
              {PRICING.map((p) => (
                <li className={styles.priceRow} key={p.room}>
                  <span className={styles.priceRoom}>{p.room}</span>
                  <p className={styles.priceFig}>{p.figure}</p>
                  <p className={styles.priceSupport}>{p.support}</p>
                </li>
              ))}
            </ul>

            <p className={styles.priceFootnote}>{PRICING_FOOTNOTE}</p>
          </div>
        </section>

        {/* ---------- the waitlist ---------- */}
        {/*
         * Fish's words from "Test Tube Wrapped" (sent 2026-12-08), adapted to
         * a page: "until probably March next year (at the earliest)" became
         * March 2027, and "drop me a reply" became the form. UPDATE OR REMOVE
         * the March 2027 line once that date has passed.
         */}
        <section className={styles.band} aria-labelledby="wait-h">
          <div className={styles.container}>
            <p className={styles.sys}>
              <span>// the waitlist</span>
            </p>
            <h2 className={styles.h2} id="wait-h">
              We&apos;re not taking on any new clients right now.
            </h2>

            <div className={styles.prose}>
              <p>
                We&apos;re full until March 2027 at the earliest. And
                we&apos;re more likely to make it a &lsquo;one out, one
                in&rsquo; system after that, so it could be a while before we
                take anyone else on.
              </p>
              <p>
                So we&apos;ve started a waitlist instead.{" "}
                <strong className={styles.askBold}>
                  Everyone on it gets first refusal on becoming a client
                </strong>
                , if and when we have capacity.
              </p>
              <p>First come, first served, so don&apos;t dilly dally.</p>
            </div>

            <WaitlistForm />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
