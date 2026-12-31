import type { ReactNode } from "react";

import { Heading } from "../heading";
import { Icon } from "../icon";
import styles from "./index.module.css";

interface Side {
  readonly label: string;
  readonly text: string;
}

interface BeforeAfterProps {
  readonly name: string;
  readonly before: Side;
  readonly after: Side;
  readonly children?: ReactNode | undefined;
}

/** One problem and its way out: its name, how it is before and how it is after, and what brings the change under them. */
export function BeforeAfter({ name, before, after, children }: BeforeAfterProps) {
  const sides = [
    { ...before, icon: "status-warning", mood: "bad" },
    { ...after, icon: "status-success", mood: "good" },
  ] as const;
  return (
    <div className={styles.root}>
      <Heading as="h3" size="card">
        {name}
      </Heading>
      <dl className={styles.sides}>
        {sides.map(({ label, text, icon, mood }) => (
          <div key={mood} className={styles.side} data-mood={mood}>
            <dt className={styles.label}>
              <Icon name={icon} />
              {label}
            </dt>
            <dd className={styles.text}>{text}</dd>
          </div>
        ))}
      </dl>
      {children}
    </div>
  );
}
