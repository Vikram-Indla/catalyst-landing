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
  readonly children: ReactNode;
}

/** One beat of the film: a tall stretch of page whose words stay in view while the scene behind them plays. */
function Beat({ index, side, id, labelledBy, hero, wide, children }: BeatProps) {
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
          <div className={styles.text} data-wide={wide || undefined}>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

interface RowsProps {
  readonly items: readonly { readonly name: string; readonly text: string }[];
  readonly cols?: 1 | 2;
  readonly tone?: "violet";
  readonly label?: string;
  readonly ordered?: boolean;
  readonly modules?: boolean;
}

const two = (n: number) => String(n).padStart(2, "0");

/** A list of named points, numbered: the one row style every beat uses. */
function Rows({ items, cols = 1, tone, label, ordered, modules }: RowsProps) {
  const List = ordered ? "ol" : "ul";
  return (
    <List className={styles.rows} data-cols={cols} data-tone={tone} aria-label={label}>
      {items.map((item, i) => (
        <li key={item.name} className={styles.row} data-module={modules ? i : undefined}>
          <span className={styles.index} aria-hidden>
            {two(i + 1)}
          </span>
          <strong>{item.name}</strong>
          <span>{item.text}</span>
        </li>
      ))}
    </List>
  );
}

const SIDES: readonly (1 | -1)[] = [1, -1, 1, -1, 1, -1, 1, -1];

/** One module's story: how it opens, what Catalyst does, what is inside the module, and what that changes. */
function Story({ story, index, side, labels }: {
  readonly story: Content["stories"][number];
  readonly index: number;
  readonly side: 1 | -1;
  readonly labels: Content["storyLabels"];
}) {
  const titleId = `${story.id}-title`;
  return (
    <Beat index={index} side={side} id={story.id} labelledBy={titleId} wide>
      <p className="eyebrow" data-tone={story.id === "strata" ? "violet" : undefined}>
        {story.name}
      </p>
      <p className={styles.open}>{story.open}</p>
      <h2 id={titleId} className="title">
        {story.title}
      </h2>
      <p className="lede">{story.body}</p>
      {story.subs.length > 0 ? (
        <ul className={styles.subs} aria-label={`${labels.subs}: ${story.name}`}>
          {story.subs.map((sub) => (
            <li key={sub}>{sub}</li>
          ))}
        </ul>
      ) : null}
      <p className={styles.impact}>
        <strong>{labels.impact}</strong>
        {story.impact}
      </p>
    </Beat>
  );
}

/** The film's beats, in order: the hero, STRATA and its nine modules, then one story for each other module. */
export function Beats({ content }: { readonly content: Content }) {
  const { hero, stories, storyLabels, strata } = content;
  const [first, ...rest] = stories;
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

      {first ? <Story story={first} index={1} side={-1} labels={storyLabels} /> : null}

      <Beat index={2} side={-1} labelledBy="modules-title" wide>
        <h3 id="modules-title" className="eyebrow" data-tone="violet">
          {strata.modulesLabel}
        </h3>
        <Rows items={strata.modules} cols={2} tone="violet" ordered modules />
      </Beat>

      {rest.map((story, i) => (
        <Story key={story.id} story={story} index={i + 3} side={SIDES[i] ?? 1} labels={storyLabels} />
      ))}
    </>
  );
}
