import type { ReactNode } from "react";

import styles from "./index.module.css";

interface InlineProps {
  readonly spread?: "start" | "between" | undefined;
  readonly children: ReactNode;
}

/** Things side by side that wrap when there is no room; `between` puts the last at the far end. */
export function Inline({ spread = "start", children }: InlineProps) {
  return (
    <div className={styles.root} data-spread={spread}>
      {children}
    </div>
  );
}
