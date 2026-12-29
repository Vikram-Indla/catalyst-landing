import { Icon } from "../icon";
import type { IconName } from "../icon/glyphs";
import type { CardKind, CardStatus, MapCardContent } from "./content";
import { Lozenge } from "./lozenge";
import styles from "./map.module.css";

interface MapCardProps {
  readonly card: MapCardContent;
}

const kindIcons: Readonly<Record<CardKind, IconName>> = {
  theme: "theme",
  okr: "objective",
  keyResult: "key-result",
};

const statusIcons: Readonly<Record<CardStatus, IconName>> = {
  good: "status-success",
  risk: "status-warning",
};

function Bar({ bar }: Pick<MapCardContent, "bar">) {
  const starts = bar.map((_, index) =>
    bar.slice(0, index).reduce((sum, { share }) => sum + share, 0),
  );
  return (
    <svg className={styles.bar} viewBox="0 0 100 2" preserveAspectRatio="none">
      {bar.map(({ share, tone }, index) => (
        <rect
          key={starts[index]}
          className={styles.part}
          data-tone={tone}
          x={(starts[index] ?? 0) * 100}
          width={share * 100 - 1}
          height="2"
        />
      ))}
    </svg>
  );
}

function Head({ card }: MapCardProps) {
  const { kind, kindName, name, state, owner } = card;
  return (
    <>
      <p className={styles.kind} data-kind={kind}>
        <Icon name={kindIcons[kind]} size="small" />
        {kindName}
      </p>
      <p className={styles.name}>{name}</p>
      {state === undefined ? null : (
        <p className={styles.line}>
          <Lozenge>{state}</Lozenge>
          {owner}
        </p>
      )}
    </>
  );
}

/** One card of the map: what it is, how it stands, and what it asks for next. */
export function MapCard({ card }: MapCardProps) {
  const { status, statusName, beside, expected, bar, summary, next, isCalm } = card;
  return (
    <div
      className={styles.card}
      data-kind={card.kind}
      data-column={card.column}
      data-perspective={card.perspective}
      data-under={card.under !== undefined}
      data-followed={card.isFollowed}
    >
      <Head card={card} />
      <p className={styles.line}>
        <span className={styles.status} data-status={status}>
          <Icon name={statusIcons[status]} size="small" />
          {statusName}
        </span>
        {beside}
      </p>
      {expected === undefined ? null : <p className={styles.line}>{expected}</p>}
      <Bar bar={bar} />
      <p className={styles.line}>{summary}</p>
      <p className={styles.next} data-calm={isCalm}>
        <Icon name={isCalm ? "check-circle" : "arrow-right"} size="small" isTurned={!isCalm} />
        {next}
      </p>
    </div>
  );
}
