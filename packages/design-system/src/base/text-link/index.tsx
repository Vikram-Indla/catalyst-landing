import Link from "next/link";

import { Icon } from "../icon";
import styles from "./index.module.css";

interface TextLinkProps {
  readonly href: string;
  readonly look?: "inline" | "arrow" | "plain" | undefined;
  readonly isAway?: boolean | undefined;
  readonly children: string;
}

/** A link in words: inside a sentence, alone with an arrow, or plain in a list of links; `isAway` for one that leaves this site. */
export function TextLink({ href, look = "inline", isAway, children }: TextLinkProps) {
  const Tag = isAway === true ? "a" : Link;
  return (
    <Tag href={href} className={styles.root} data-look={look}>
      {children}
      {look === "arrow" ? <Icon name="arrow-right" isTurned /> : null}
    </Tag>
  );
}
