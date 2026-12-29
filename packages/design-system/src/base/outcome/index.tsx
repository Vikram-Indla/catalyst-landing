import type { ReactNode, Ref } from "react";

import { Heading } from "../heading";
import { Icon } from "../icon";
import styles from "./index.module.css";

interface OutcomeProps {
  readonly ref?: Ref<HTMLDivElement> | undefined;
  readonly title: string;
  readonly children: ReactNode;
}

/** A form that has done its work: a tick, what happened, and what to do next. */
export function Outcome({ ref, title, children }: OutcomeProps) {
  return (
    <div ref={ref} tabIndex={-1} role="status" className={styles.root}>
      <span className={styles.mark}>
        <Icon name="check-mark" size="large" />
      </span>
      <Heading as="h3" size="card">
        {title}
      </Heading>
      {children}
    </div>
  );
}
