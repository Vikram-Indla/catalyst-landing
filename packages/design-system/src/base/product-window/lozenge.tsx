import styles from "./index.module.css";

interface LozengeProps {
  readonly children: string;
}

/** The state a record is in, in the product's own colours. */
export function Lozenge({ children }: LozengeProps) {
  return <span className={styles.lozenge}>{children}</span>;
}
