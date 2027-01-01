import type { ReactNode, Ref } from "react";

import styles from "./index.module.css";

interface RobotStandProps {
  readonly ref?: Ref<HTMLDivElement> | undefined;
  readonly isReady: boolean;
  readonly children?: ReactNode | undefined;
}

/** The place above a card where the robot floats. It is a decoration, so a screen reader passes it by. */
export function RobotStand({ ref, isReady, children }: RobotStandProps) {
  return (
    <div ref={ref} className={styles.root} data-ready={isReady} aria-hidden="true">
      {children}
    </div>
  );
}
