import type { ReactNode } from "react";

import styles from "./index.module.css";

interface GridProps {
  readonly columns: 1 | 2 | 3 | 4;
  readonly items: readonly { readonly id: string; readonly content: ReactNode }[];
}

/** A list of like things in columns of one width; a phone shows them one under the other. */
export function Grid({ columns, items }: GridProps) {
  return (
    <ul className={styles.root} data-columns={columns}>
      {items.map(({ id, content }) => (
        <li key={id} className={styles.item}>
          {content}
        </li>
      ))}
    </ul>
  );
}
