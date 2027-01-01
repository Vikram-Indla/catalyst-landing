import type { CardKind, CardStatus, MapCardContent } from "./content";
import type { ScreenIconName } from "../icon/screen-glyphs";
import styles from "./map.module.css";
import { ScreenIcon } from "./screen-icon";

interface KindProps {
  readonly card: Pick<MapCardContent, "kind" | "kindName">;
}

interface StatusProps {
  readonly card: Pick<MapCardContent, "status" | "statusName">;
}

const kindIcons: Readonly<Record<CardKind, ScreenIconName>> = {
  theme: "theme",
  okr: "objective",
  kpi: "target",
  project: "project",
  dependency: "link",
  benefit: "goal",
  risk: "status-warning",
};

const statusIcons: Readonly<Record<CardStatus, ScreenIconName>> = {
  good: "status-success",
  risk: "status-warning",
  off: "status-error",
};

/** The small label that says what a card is. */
export function KindLabel({ card }: KindProps) {
  return (
    <span className={styles.kind} data-kind={card.kind}>
      <ScreenIcon name={kindIcons[card.kind]} size="small" />
      {card.kindName}
    </span>
  );
}

/** Where a card stands, in a sign and in words. */
export function StatusLine({ card }: StatusProps) {
  return (
    <span className={styles.status} data-status={card.status}>
      <ScreenIcon name={statusIcons[card.status]} size="small" />
      {card.statusName}
    </span>
  );
}

/** One card of the map: a small label, the problem in its own words, and where it stands. */
export function MapCard({ card }: { readonly card: MapCardContent }) {
  return (
    <span className={styles.card} data-status={card.status}>
      <span className={styles.face}>
        <KindLabel card={card} />
        <span className={styles.name}>{card.name}</span>
        <StatusLine card={card} />
      </span>
    </span>
  );
}
