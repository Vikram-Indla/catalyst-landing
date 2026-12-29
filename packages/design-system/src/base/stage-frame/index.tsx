import type { ReactNode, Ref } from "react";

import styles from "./index.module.css";

interface StageFrameProps {
  readonly ref?: Ref<HTMLDivElement> | undefined;
  readonly label: string;
  readonly title: string;
  readonly items: readonly string[];
  readonly isReady: boolean;
  readonly children?: ReactNode | undefined;
}

/**
 * Where the 3D scene plays, one picture to a screen reader. A plain drawing of the goal and its work stands there
 * first, gives way once the scene is ready, and stays where there is none.
 */
export function StageFrame({ ref, label, title, items, isReady, children }: StageFrameProps) {
  return (
    <div ref={ref} className={styles.root} role="img" aria-label={label} data-ready={isReady}>
      <div className={styles.drawing}>
        <p className={styles.goal}>{title}</p>
        <ul className={styles.items}>
          {items.map((item) => (
            <li key={item} className={styles.item}>
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.scene}>{children}</div>
    </div>
  );
}
