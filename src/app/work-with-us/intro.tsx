"use client";

import { useVisitor, shapeOf } from "@/personalisation/use-visitor";
import styles from "@/styles/path.module.css";

/*
 * DRAFT COPY throughout, rewritten 2026-12-09 after Fish called the old page
 * "very AI-generated". Plain words, no jokes on shapes, one real result.
 *
 * The Tess figure is Fish's own claim from his "Test Tube Wrapped" broadcast:
 * "we've helped her grow by around 40% to surpass 7 figures in annual
 * revenue". Keep "around"; it is his word.
 *
 * Fish owns all of this and should overwrite it.
 */

function Body({ opener }: { opener: React.ReactNode }) {
  return (
    <div className={styles.intro}>
      <p>{opener}</p>
      <p>
        There&apos;s no clever trick to it. We set the plan with you, we sit
        inside your business as your marketing team, and we keep at it, month
        after month. It&apos;s how we helped Tess Cope grow her business by
        around 40%, past seven figures a year.
      </p>
      <p>
        Here&apos;s how we work, what it costs, and how to get first refusal
        when we&apos;ve got space.
      </p>
    </div>
  );
}

export function Intro() {
  const visitor = useVisitor();
  const shape = visitor.ready ? shapeOf(visitor) : "neither";
  const { name, company } = visitor;

  if (shape === "both") {
    return (
      <Body
        opener={
          <>
            So {company}{" "}needs someone to run its marketing, {name}.
            That&apos;s what we do, for a small number of businesses at a time.
          </>
        }
      />
    );
  }

  if (shape === "company") {
    return (
      <Body
        opener={
          <>
            So {company}{" "}needs someone to run its marketing. That&apos;s what
            we do, for a small number of businesses at a time.
          </>
        }
      />
    );
  }

  if (shape === "name") {
    return (
      <Body
        opener={
          <>
            So you need someone to run your marketing, {name}. That&apos;s what
            we do, for a small number of businesses at a time.
          </>
        }
      />
    );
  }

  return (
    <Body
      opener={
        <>
          So you need someone to run your marketing. That&apos;s what we do,
          for a small number of businesses at a time.
        </>
      }
    />
  );
}
