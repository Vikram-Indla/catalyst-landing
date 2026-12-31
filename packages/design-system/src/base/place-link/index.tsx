import Link from "next/link";

import { Icon } from "../icon";
import type { Tag } from "../tag-list/tag";
import styles from "./index.module.css";

interface PlaceLinkProps extends Pick<Tag, "name" | "icon" | "tone"> {
  readonly href: string;
  readonly line: string;
  readonly look?: "row" | "plain" | "card" | undefined;
  readonly isHere?: boolean | undefined;
  readonly onPick?: (() => void) | undefined;
}

/** A way to a page: its icon, its name and a line about it, as a row of a menu, as a card, or plain inside a card. */
export function PlaceLink(props: PlaceLinkProps) {
  const { href, name, line, icon, tone, look = "row", isHere = false, onPick } = props;
  return (
    <Link
      href={href}
      className={styles.root}
      data-look={look}
      aria-current={isHere ? "page" : undefined}
      {...(onPick === undefined ? {} : { onClick: onPick })}
    >
      <span className={styles.icon} data-tone={tone}>
        <Icon name={icon} />
      </span>
      <span className={styles.words}>
        <span className={styles.name}>{name}</span>
        <span className={styles.line}>{line}</span>
      </span>
    </Link>
  );
}
