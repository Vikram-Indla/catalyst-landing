import { Icon } from "../icon";
import { CardPanel } from "./card-panel";
import type { WindowContent } from "./content";
import styles from "./index.module.css";
import { Lozenge } from "./lozenge";
import { MapCard } from "./map-card";
import { StrategyMap } from "./strategy-map.client";

interface CommandCentreProps {
  readonly content: WindowContent;
}

/** STRATA's Command Centre, open on its Strategy Map. */
export function CommandCentre({ content }: CommandCentreProps) {
  const { areas, current, state, views, cycle, filter, map } = content;
  return (
    <div className={styles.page}>
      <p className={styles.quiet}>
        {areas[0]?.name} / {current}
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
      <StrategyMap
        label={map.label}
        start={map.start}
        close={map.close}
        cards={map.cards.map((card) => ({
          id: card.id,
          row: card.row,
          column: card.column,
          under: card.under,
          isFollowed: card.isFollowed,
          face: <MapCard card={card} />,
          panel: <CardPanel card={card} behind={map.behind} />,
        }))}
      />
    </div>
  );
}
