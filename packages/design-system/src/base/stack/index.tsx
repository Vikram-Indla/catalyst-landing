import type { ReactNode } from "react";

import type { Gap } from "../../tokens";
import styles from "./index.module.css";

interface StackProps {
  readonly gap?: Gap | undefined;
  readonly children: ReactNode;
}

/** Things one under the other, a token apart. */
export function Stack({ gap = "200", children }: StackProps) {
  return (
    <div className={styles.root} data-gap={gap}>
      {children}
    </div>
  );
}
