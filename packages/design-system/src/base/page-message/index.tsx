import type { ReactNode } from "react";

import { Heading } from "../heading";
import { Text } from "../text";
import styles from "./index.module.css";

interface PageMessageProps {
  readonly title: string;
  readonly body?: string | undefined;
  readonly children?: ReactNode | undefined;
}

/** A page that has only one thing to say: it is not there, or it broke. */
export function PageMessage({ title, body, children }: PageMessageProps) {
  return (
    <div className={styles.root}>
      <Heading as="h1" size="card">
        {title}
      </Heading>
      {body === undefined ? null : <Text tone="subtle">{body}</Text>}
      {children}
    </div>
  );
}
