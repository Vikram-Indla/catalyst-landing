import Link from "next/link";

import { Icon } from "../icon";
import styles from "./index.module.css";

interface TextLinkProps {
  readonly href: string;
  readonly look?: "inline" | "arrow" | "plain" | undefined;
  readonly children: string;
}

/** A link in words: inside a sentence, alone with an arrow, or plain in a list of links. */
export function TextLink({ href, look = "inline", children }: TextLinkProps) {
  return (
    <Link href={href} className={styles.root} data-look={look}>
      {children}
      {look === "arrow" ? <Icon name="arrow-right" isTurned /> : null}
    </Link>
  );
}
