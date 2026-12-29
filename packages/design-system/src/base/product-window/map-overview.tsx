import type { MapContent } from "./content";
import styles from "./map.module.css";
import { rowOf } from "./places";

interface MapOverviewProps {
  readonly name: string;
  readonly cards: MapContent["cards"];
}

/** The small picture of the whole map in its corner. */
export function MapOverview({ name, cards }: MapOverviewProps) {
  return (
    <div className={styles.overview}>
      <p className={styles.overviewName}>{name}</p>
      <svg className={styles.mini} viewBox="0 0 17 11">
        <rect className={styles.view} x="0.1" y="0.1" width="16.8" height="10.8" />
        {cards.map(({ name: card, kind, column, perspective }) => (
          <g key={card} className={styles.pin} data-perspective={perspective}>
            <rect
              className={styles.miniCard}
              x={column}
              y={1 + rowOf[kind] * 3.3}
              width="3"
              height="2.4"
            />
            <rect
              className={styles.miniEdge}
              x={column}
              y={1 + rowOf[kind] * 3.3}
              width="0.3"
              height="2.4"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
