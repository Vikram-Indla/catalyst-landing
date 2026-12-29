import type { WorkState } from "./content";
import styles from "./index.module.css";

interface LozengeProps {
  readonly state: WorkState;
  readonly children: string;
}

/** A status in the product's own colours. */
export function Lozenge({ state, children }: LozengeProps) {
  return (
    <span className={styles.lozenge} data-state={state}>
      {children}
    </span>
  );
}
