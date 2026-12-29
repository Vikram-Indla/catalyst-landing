import styles from "./index.module.css";

interface TagListProps {
  readonly label: string;
  readonly items: readonly string[];
}

/** Short names of one kind, as a wrapping row. */
export function TagList({ label, items }: TagListProps) {
  return (
    <ul className={styles.root} aria-label={label}>
      {items.map((item) => (
        <li key={item} className={styles.item}>
          {item}
        </li>
      ))}
    </ul>
  );
}
