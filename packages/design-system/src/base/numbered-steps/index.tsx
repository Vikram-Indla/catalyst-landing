import styles from "./index.module.css";

interface NumberedStepsProps {
  readonly items: readonly string[];
}

/** What happens, in order. */
export function NumberedSteps({ items }: NumberedStepsProps) {
  return (
    <ol className={styles.root}>
      {items.map((item, index) => (
        <li key={item} className={styles.item}>
          <span className={styles.number} aria-hidden="true">
            {index + 1}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}
