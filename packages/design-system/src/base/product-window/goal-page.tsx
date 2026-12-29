import type { WindowContent } from "./content";
import styles from "./index.module.css";
import { Lozenge } from "./lozenge";
import { Person } from "./person";
import { Trend } from "./trend";

interface GoalPageProps {
  readonly content: WindowContent;
  readonly dir: "ltr" | "rtl";
}

function Measure({ content, dir }: GoalPageProps) {
  return (
    <div className={styles.panel}>
      <p className={styles.panelTitle}>{content.measure}</p>
      <div className={styles.figures}>
        {content.figures.map(({ name, value }, index) => (
          <p key={name} className={styles.figure} data-main={index === 1}>
            <span className={styles.quiet}>{name}</span>
            <span className={styles.value}>{value}</span>
          </p>
        ))}
        <p className={styles.legend}>
          <span className={styles.key} data-key="actual">
            {content.legend.actual}
          </span>
          <span className={styles.key} data-key="plan">
            {content.legend.plan}
          </span>
        </p>
      </div>
      <Trend trend={content.trend} dir={dir} />
    </div>
  );
}

function Work({ work, progress, pieces }: WindowContent) {
  return (
    <div className={styles.panel}>
      <p className={styles.panelTitle}>
        {work}
        <span className={styles.quiet}>{progress.label}</span>
      </p>
      <svg className={styles.progress} viewBox="0 0 100 2" preserveAspectRatio="none">
        <rect className={styles.progressTrack} width="100" height="2" />
        <rect className={styles.progressDone} width={progress.share * 100} height="2" />
      </svg>
      {pieces.map(({ code, name, state, stateName, owner }) => (
        <p key={code} className={styles.row}>
          <span className={styles.code}>{code}</span>
          <span className={styles.name}>{name}</span>
          <Lozenge state={state}>{stateName}</Lozenge>
          <Person>{owner}</Person>
        </p>
      ))}
    </div>
  );
}

/** The page of one goal: who owns it, how its measure is doing, and the work that moves it. */
export function GoalPage({ content, dir }: GoalPageProps) {
  return (
    <div className={styles.page}>
      <div className={styles.head}>
        <p className={styles.quiet}>
          {content.hub} / {content.current}
        </p>
        <p className={styles.title}>
          {content.title}
          <Lozenge state="done">{content.status}</Lozenge>
        </p>
        <p className={styles.facts}>
          {content.facts.map(({ name, value }) => (
            <span key={name}>
              {name} <span className={styles.fact}>{value}</span>
            </span>
          ))}
        </p>
      </div>
      <Measure content={content} dir={dir} />
      <Work {...content} />
    </div>
  );
}
