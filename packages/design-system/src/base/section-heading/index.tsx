import type { ReactNode } from "react";

import { Heading } from "../heading";
import { Text } from "../text";
import styles from "./index.module.css";

interface SectionHeadingProps {
  readonly id: string;
  readonly title: string;
  readonly lede?: string | undefined;
  readonly children?: ReactNode | undefined;
}

/** What opens a section: its title and one or two sentences, with room under them. */
export function SectionHeading({ id, title, lede, children }: SectionHeadingProps) {
  return (
    <div className={styles.root}>
      <Heading as="h2" size="title" id={id}>
        {title}
      </Heading>
      {lede === undefined ? null : (
        <Text size="lede" tone="subtle">
          {lede}
        </Text>
      )}
      {children}
    </div>
  );
}
