import Link from "next/link";

import { Icon } from "../icon";
import styles from "./index.module.css";
import type { Tag } from "./tag";

interface TagListProps {
  readonly label: string;
  readonly items: readonly Tag[];
}

/** Short names of one kind, each with its icon, as a wrapping row; a name with a place of its own leads there. */
export function TagList({ label, items }: TagListProps) {
  return (
    <ul className={styles.root} aria-label={label}>
      {items.map(({ name, icon, tone, href }) => (
        <li key={name} className={styles.item}>
          <span className={styles.icon} data-tone={tone}>
            <Icon name={icon} />
          </span>
          {href === undefined ? (
            name
          ) : (
            <Link href={href} className={styles.link}>
              {name}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
