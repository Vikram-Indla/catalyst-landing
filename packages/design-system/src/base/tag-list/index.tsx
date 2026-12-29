import { Icon } from "../icon";
import styles from "./index.module.css";
import type { Tag } from "./tag";

interface TagListProps {
  readonly label: string;
  readonly items: readonly Tag[];
}

/** Short names of one kind, each with its icon, as a wrapping row. */
export function TagList({ label, items }: TagListProps) {
  return (
    <ul className={styles.root} aria-label={label}>
      {items.map(({ name, icon, tone }) => (
        <li key={name} className={styles.item}>
          <span className={styles.icon} data-tone={tone}>
            <Icon name={icon} />
          </span>
          {name}
        </li>
      ))}
    </ul>
  );
}
