import { useId } from "react";

import styles from "./index.module.css";

interface DisclosureListProps {
  readonly items: readonly { readonly title: string; readonly body: string }[];
}

/** Questions of which one is open at a time, the first to begin with: opening another closes it, without a script. */
export function DisclosureList({ items }: DisclosureListProps) {
  const group = useId();
  return (
    <div className={styles.root}>
      {items.map(({ title, body }, index) => (
        <details key={title} name={group} className={styles.item} open={index === 0}>
          <summary className={styles.title}>
            <span>{title}</span>
            <span className={styles.sign} aria-hidden="true" />
          </summary>
          <p className={styles.body}>{body}</p>
        </details>
      ))}
    </div>
  );
}
