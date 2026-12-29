import { Icon } from "../icon";
import styles from "./index.module.css";

interface FieldErrorProps {
  readonly id: string;
  readonly children: string | undefined;
}

/** What is wrong with one field, under it; nothing while it is right. */
export function FieldError({ id, children }: FieldErrorProps) {
  return children === undefined ? null : (
    <p id={id} className={styles.root}>
      <Icon name="status-warning" />
      {children}
    </p>
  );
}
