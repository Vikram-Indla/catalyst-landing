import type { ReactNode } from "react";

import type { CardPlace } from "./content";
import styles from "./map.module.css";

interface MapSpotProps {
  readonly place: CardPlace;
  readonly group: string;
  readonly isChosen: boolean;
  readonly isDim: boolean;
  readonly onChoose: (id: string) => void;
  readonly onOver: (id: string | undefined) => void;
  readonly children: ReactNode;
}

/** A card's own place on the map, one choice of the map's group. It stays still while the card in it lifts. */
export function MapSpot({
  place,
  group,
  isChosen,
  isDim,
  onChoose,
  onOver,
  children,
}: MapSpotProps) {
  const { id, row, column, under, isFollowed } = place;
  return (
    <label
      className={styles.spot}
      data-row={row}
      data-column={column}
      data-under={under !== undefined}
      data-followed={isFollowed}
      data-dim={isDim}
      onPointerEnter={() => {
        onOver(id);
      }}
      onPointerLeave={() => {
        onOver(undefined);
      }}
    >
      <input
        type="radio"
        className={styles.input}
        name={group}
        checked={isChosen}
        onChange={() => {
          onChoose(id);
        }}
      />
      {children}
    </label>
  );
}
