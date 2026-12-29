import type { ReactNode } from "react";

import styles from "./index.module.css";

interface SplitProps {
  readonly share?: "even" | "end" | undefined;
  readonly align?: "start" | "center" | undefined;
  readonly start: ReactNode;
  readonly end: ReactNode;
}

/** Two parts side by side, the end one wider with `share="end"`; one under the other where there is no room. */
export function Split({ share = "even", align = "start", start, end }: SplitProps) {
  return (
    <div className={styles.root} data-share={share} data-align={align}>
      <div className={styles.part}>{start}</div>
      <div className={styles.part}>{end}</div>
    </div>
  );
}
