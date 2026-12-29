import { Logo } from "../logo";
import styles from "./index.module.css";
import { Person } from "./person";

interface WindowBarProps {
  readonly search: string;
  readonly create: string;
  readonly person: string;
}

/** The product's own top bar. */
export function WindowBar({ search, create, person }: WindowBarProps) {
  return (
    <div className={styles.bar} aria-hidden="true">
      <Logo size="small" />
      <span className={styles.search}>{search}</span>
      <span className={styles.create}>{create}</span>
      <Person>{person}</Person>
    </div>
  );
}
