import type { ReactNode } from "react";

import styles from "./index.module.css";

interface OpeningFrameProps {
  readonly id: string;
  readonly labelledBy: string;
  readonly title: ReactNode;
  readonly aside: ReactNode;
  readonly children: ReactNode;
}

/** The first screen: the headline, what goes with it, and the product below, with the line that leads into the story. */
export function OpeningFrame({ id, labelledBy, title, aside, children }: OpeningFrameProps) {
  return (
    <section id={id} className={styles.root} aria-labelledby={labelledBy}>
      <div className={styles.words}>
        {title}
        {aside}
      </div>
      <div className={styles.show}>{children}</div>
      <span className={styles.line} aria-hidden="true" />
    </section>
  );
}
