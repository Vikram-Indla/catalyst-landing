import type { ReactNode } from "react";

import type { Content } from "@/content";

import { ArrowIcon } from "../site/marks";
import styles from "./film.module.css";

interface BeatProps {
  readonly index: number;
  readonly side: 1 | -1;
  readonly id?: string;
  readonly labelledBy: string;
  readonly hero?: boolean;
  readonly wide?: boolean;
  /** A story: its two parts share one place and take turns. */
  readonly story?: boolean;
  readonly children: ReactNode;
}

/** One beat of the film: a tall stretch of page whose words stay in view while the scene behind them plays. */
function Beat({ index, side, id, labelledBy, hero, wide, story, children }: BeatProps) {
  return (
    <section
      className={styles.beat}
      data-beat={index}
      data-side={side}
      data-hero={hero || undefined}
      data-on={index === 0}
      id={id}
      aria-labelledby={labelledBy}
    >
      <div className={styles.pin}>
        <div className={`container ${styles.inner}`}>
          <div className={styles.text} data-wide={wide || undefined} data-story={story || undefined}>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

const SIDES: readonly (1 | -1)[] = [-1, 1, -1, 1, -1, 1, -1, 1];

/**
 * One module's story, in two parts that take turns as the visitor scrolls: first the problem, one point at a time,
 * then what the module does, what is inside it, and what that changes.
 */
function Story({ story, index, side, labels }: {
  readonly story: Content["stories"][number];
  readonly index: number;
  readonly side: 1 | -1;
  readonly labels: Content["storyLabels"];
}) {
  const titleId = `${story.id}-title`;
  return (
    <Beat index={index} side={side} id={story.id} labelledBy={titleId} wide story>
      <div className={styles.chapter} data-chapter="0">
        <p className="eyebrow" data-tone="warn">
          {story.name}
          <span className={styles.stageName}>{labels.before}</span>
        </p>
        <p className={styles.open}>{story.open}</p>
        <ul className={styles.pains}>
          {story.pains.map((pain, i) => (
            <li key={pain} data-step={i}>
              {pain}
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.chapter} data-chapter="1">
        <p className="eyebrow">
          {story.name}
          <span className={styles.stageName}>{labels.after}</span>
        </p>
        <h2 id={titleId} className="title">
          {story.title}
        </h2>
        <p className="lede">{story.body}</p>
        <ul className={styles.subs} aria-label={`${labels.subs}: ${story.name}`}>
          {story.subs.map((sub) => (
            <li key={sub}>{sub}</li>
          ))}
        </ul>
        <p className={styles.impact}>
          <strong>{labels.impact}</strong>
          {story.impact}
        </p>
      </div>
    </Beat>
  );
}

/** The film's beats, in order: the hero, then one story for each module. */
export function Beats({ content }: { readonly content: Content }) {
  const { hero, stories, storyLabels } = content;
  return (
    <>
      <Beat index={0} side={1} hero labelledBy="hero-title">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1 id="hero-title" className="display">
          {hero.titleA}
          <span className={styles.accent}>{hero.titleB}</span>
        </h1>
        <p className="lede">{hero.lede}</p>
        <div className={styles.actions}>
          <a href="#request" className="btn" data-look="primary">
            {hero.primary}
          </a>
          <a href="#strata" className="textLink">
            {hero.secondary}
            <ArrowIcon className="arrow" />
          </a>
        </div>
        <dl className={styles.facts}>
          {hero.facts.map((fact) => (
            <div key={fact.label} className={styles.fact}>
              <dt>{fact.label}</dt>
              <dd className="num">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <p className={styles.hint} aria-hidden>
          {hero.scroll}
        </p>
      </Beat>

      {stories.map((story, i) => (
        <Story key={story.id} story={story} index={i + 1} side={SIDES[i] ?? 1} labels={storyLabels} />
      ))}
    </>
  );
}
