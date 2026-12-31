import { Icon } from "../icon";
import styles from "./index.module.css";

interface TickListProps {
  readonly label?: string | undefined;
  readonly mark?: "tick" | "worry" | undefined;
  readonly items: readonly string[];
}

/** Short lines with a mark each: a tick for what something includes, or a warning for what goes wrong. */
export function TickList({ label, mark = "tick", items }: TickListProps) {
  return (
    <ul className={styles.root} aria-label={label} data-mark={mark}>
      {items.map((item) => (
        <li key={item} className={styles.item}>
          <Icon name={mark === "tick" ? "check-mark" : "status-warning"} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
