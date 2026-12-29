import { Icon } from "../icon";
import styles from "./index.module.css";

interface TickListProps {
  readonly label?: string | undefined;
  readonly items: readonly string[];
}

/** What something includes, one tick a line. */
export function TickList({ label, items }: TickListProps) {
  return (
    <ul className={styles.root} aria-label={label}>
      {items.map((item) => (
        <li key={item} className={styles.item}>
          <Icon name="check-mark" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
