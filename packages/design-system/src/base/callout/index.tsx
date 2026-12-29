import styles from "./index.module.css";

interface CalloutProps {
  readonly children: string;
}

/** A remark that belongs to what stands above it. */
export function Callout({ children }: CalloutProps) {
  return <p className={styles.root}>{children}</p>;
}
