import { Icon } from "../icon";
import type { WindowContent } from "./content";
import styles from "./index.module.css";
import { Lozenge } from "./lozenge";
import { StrategyMap } from "./strategy-map";

interface CommandCentreProps {
  readonly content: WindowContent;
}

/** STRATA's Command Centre, open on its Strategy Map. */
export function CommandCentre({ content }: CommandCentreProps) {
  const { areas, current, state, views, cycle, filter, map } = content;
  return (
    <div className={styles.page}>
      <p className={styles.quiet}>
        {areas[0]} / {current}
      </p>
      <div className={styles.head}>
        <p className={styles.title}>
          {current}
          <Lozenge>{state}</Lozenge>
        </p>
        <p className={styles.views}>
          {views.map((view, index) => (
            <span key={view} className={styles.view} data-current={index === 0}>
              {view}
            </span>
          ))}
        </p>
      </div>
      <p className={styles.tools}>
        <span className={styles.tool}>
          <Icon name="timeline" size="small" />
          {cycle}
        </span>
        <span className={styles.tool}>
          <Icon name="filter" size="small" />
          {filter}
        </span>
      </p>
      <StrategyMap map={map} />
    </div>
  );
}
