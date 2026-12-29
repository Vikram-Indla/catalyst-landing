import type { ReactNode } from "react";

import styles from "./index.module.css";

interface SectionProps {
  readonly id: string;
  readonly labelledBy: string;
  readonly isBand?: boolean | undefined;
  readonly children: ReactNode;
}

/** One part of the page, as wide as the page's text; a band stands on the lighter surface between two lines. */
export function Section({ id, labelledBy, isBand, children }: SectionProps) {
  return (
    <section id={id} className={styles.root} aria-labelledby={labelledBy} data-band={isBand}>
      <div className={styles.inner}>{children}</div>
    </section>
  );
}
