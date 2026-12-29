import type { ReactNode } from "react";

import styles from "./index.module.css";

interface TextProps {
  readonly as?: "p" | "span" | undefined;
  readonly size?: "lede" | "large" | "medium" | undefined;
  readonly tone?: "default" | "subtle" | undefined;
  readonly reserveLines?: 2 | undefined;
  readonly children: ReactNode;
}

/** Running text in one of the page's three sizes. `reserveLines` keeps room for two, so cards side by side line up. */
export function Text({
  as: Tag = "p",
  size = "large",
  tone = "default",
  reserveLines,
  children,
}: TextProps) {
  return (
    <Tag className={styles.root} data-size={size} data-tone={tone} data-reserve={reserveLines}>
      {children}
    </Tag>
  );
}
