import { TickList } from "../tick-list";
import styles from "./index.module.css";

interface DraftCardProps {
  readonly given: { readonly label: string; readonly text: string };
  readonly made: { readonly label: string; readonly lines: readonly string[] };
  readonly note: string;
}

/** One example of a draft: what someone typed, what came back, and who decides. */
export function DraftCard({ given, made, note }: DraftCardProps) {
  return (
    <div className={styles.root}>
      <div className={styles.given}>
        <p className={styles.label}>{given.label}</p>
        <p>{given.text}</p>
      </div>
      <div className={styles.made}>
        <p className={styles.label}>{made.label}</p>
        <TickList items={made.lines} />
        <p className={styles.label}>{note}</p>
      </div>
    </div>
  );
}
