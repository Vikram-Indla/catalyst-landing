import styles from "./index.module.css";

interface PersonProps {
  readonly children: string;
}

/** Someone's initials in a circle. */
export function Person({ children }: PersonProps) {
  return <span className={styles.person}>{children}</span>;
}
