import styles from "./index.module.css";

interface PriceProps {
  readonly amount: string;
  readonly note: string;
}

/** What a plan costs, and for how much of it. */
export function Price({ amount, note }: PriceProps) {
  return (
    <p className={styles.root}>
      <span className={styles.amount}>{amount}</span>
      <span className={styles.note}>{note}</span>
    </p>
  );
}
