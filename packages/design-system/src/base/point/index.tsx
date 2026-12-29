import { Heading } from "../heading";
import { Text } from "../text";
import styles from "./index.module.css";

interface PointProps {
  readonly name: string;
  readonly text: string;
}

/** One claim of several: its name and a sentence under a line. */
export function Point({ name, text }: PointProps) {
  return (
    <div className={styles.root}>
      <Heading as="h3" size="item">
        {name}
      </Heading>
      <Text tone="subtle">{text}</Text>
    </div>
  );
}
