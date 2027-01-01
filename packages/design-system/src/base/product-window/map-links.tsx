import type { CardPlace } from "./content";
import styles from "./map.module.css";
import { linkPath } from "./places";

interface MapLinksProps {
  readonly places: readonly CardPlace[];
  readonly lit: ReadonlySet<string>;
}

/** The lines from each card down to those under it, one strip between every two rows. */
export function MapLinks({ places, lit }: MapLinksProps) {
  const columnOf = new Map(places.map(({ id, column }) => [id, column]));
  const hanging = places.filter(({ under }) => under !== undefined);
  return [...new Set(hanging.map(({ row }) => row))].map((row) => (
    <svg
      key={row}
      className={styles.links}
      viewBox="0 0 8 1"
      preserveAspectRatio="none"
      aria-hidden="true"
      data-row={row}
    >
      {hanging
        .filter((place) => place.row === row)
        .toSorted((a, b) => Number(lit.has(a.id)) - Number(lit.has(b.id)))
        .map(({ id, column, under = id }) => (
          <path
            key={id}
            className={styles.link}
            data-lit={lit.has(id) && lit.has(under)}
            d={linkPath(columnOf.get(under) ?? column, column)}
          />
        ))}
    </svg>
  ));
}
