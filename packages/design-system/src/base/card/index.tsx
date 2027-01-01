import type { ReactNode } from "react";

import styles from "./index.module.css";

interface CardProps {
  readonly tone?: "surface" | "sunken" | "chosen" | undefined;
  readonly children: ReactNode;
}

/** A panel with the page's one card look; the chosen one of several stands out by its line and its shadow. */
export function Card({ tone = "surface", children }: CardProps) {
  return (
    <div className={styles.root} data-tone={tone}>
      {children}
    </div>
  );
}
