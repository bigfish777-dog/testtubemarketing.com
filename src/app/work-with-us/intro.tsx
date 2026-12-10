"use client";

import { useVisitor } from "@/personalisation/use-visitor";
import styles from "@/styles/path.module.css";

/*
 * FISH'S COPY, verbatim, sent 2026-12-10 as his amends to Claude's draft.
 * Do not reword. The one addition, Fish's pick the same day: the visitor's
 * name after "your marketing" when they gave one in the terminal.
 */

export function Intro() {
  const visitor = useVisitor();
  const name = visitor.ready ? visitor.name.trim() : "";
  return (
    <div className={styles.intro}>
      <p>
        So you need someone to run your marketing{name ? `, ${name}` : ""}.
        Well, you&apos;ve landed in
        the right place, because that&apos;s what we do for a select number of
        businesses.
      </p>
      <p>
        There&apos;s no clever trick to how we get great results for our
        clients. We simply take our decades of experience to create a plan with
        you, sit inside your business as your marketing team, and then keep at
        it month after month.
      </p>
      <p>
        It&apos;s how we helped Tess Cope grow by over 40% and break 7-figures
        for the first time, Young Driver reduce their CPA by 78% and reach a
        £1million run rate from ads they were told &ldquo;couldn&apos;t
        work&rdquo;, and help dozens of other businesses finally get tangible
        results from their marketing.
      </p>
      <p>
        <strong className={styles.askBold}>
          Here&apos;s how we work, what it costs, and how to get first refusal
          when we have capacity for new clients.
        </strong>
      </p>
    </div>
  );
}
