import type { ReactNode } from "react";

import styles from "./index.module.css";

interface CardProps {
  readonly tone?: "surface" | "sunken" | "chosen" | undefined;
  readonly foot?: ReactNode;
  readonly children: ReactNode;
}

/** A panel with the page's one card look; the chosen one of several stands out by its line and its shadow. A foot stays at the bottom, so cards in a row end alike. */
export function Card({ tone = "surface", foot, children }: CardProps) {
  return (
    <div className={styles.root} data-tone={tone}>
      {foot === undefined ? (
        children
      ) : (
        <>
          <div className={styles.body}>{children}</div>
          <div className={styles.foot}>{foot}</div>
        </>
      )}
    </div>
  );
}
