import { Icon } from "../icon";
import type { CardKind, MapCardContent, MapContent } from "./content";
import { MapCard } from "./map-card";
import styles from "./map.module.css";
import { MapOverview } from "./map-overview";
import { linkPath } from "./places";

interface StrategyMapProps {
  readonly map: MapContent;
}

interface LinksProps {
  readonly cards: readonly MapCardContent[];
  readonly to: CardKind;
}

function Links({ cards, to }: LinksProps) {
  return (
    <svg className={styles.links} viewBox="0 0 16 1" preserveAspectRatio="none" data-to={to}>
      {cards
        .filter(({ kind }) => kind === to)
        .map((card) => (
          <path key={card.name} className={styles.link} d={linkPath(card)} />
        ))}
    </svg>
  );
}

/** The Strategy Map: each theme, the OKRs under it, and the key results under those. */
export function StrategyMap({ map }: StrategyMapProps) {
  const { cards, overview, zoom, legend } = map;
  return (
    <>
      <div className={styles.frame}>
        <div className={styles.plane}>
          {cards.map((card) => (
            <MapCard key={card.name} card={card} />
          ))}
          <Links cards={cards} to="okr" />
          <Links cards={cards} to="keyResult" />
        </div>
        <p className={styles.controls}>
          <Icon name="zoom-in" />
          {zoom}
          <Icon name="zoom-out" />
        </p>
        <MapOverview name={overview} cards={cards} />
      </div>
      <p className={styles.legend}>
        <span className={styles.key} data-perspective="customer">
          {legend.customer}
        </span>
        <span className={styles.key} data-perspective="financial">
          {legend.financial}
        </span>
        <span className={styles.dashes}>{legend.link}</span>
      </p>
    </>
  );
}
