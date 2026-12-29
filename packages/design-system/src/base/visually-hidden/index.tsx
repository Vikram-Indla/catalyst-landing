import styles from "./index.module.css";

interface VisuallyHiddenProps {
  readonly children: string;
}

/** Words for a screen reader only. */
export function VisuallyHidden({ children }: VisuallyHiddenProps) {
  return <span className={styles.root}>{children}</span>;
}
