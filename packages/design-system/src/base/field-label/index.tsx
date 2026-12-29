import styles from "./index.module.css";

interface FieldLabelProps {
  readonly children: string;
}

/** The name of a field that must be filled in, with its mark. */
export function FieldLabel({ children }: FieldLabelProps) {
  return (
    <span className={styles.root}>
      {children}
      <span className={styles.mark} aria-hidden="true">
        *
      </span>
    </span>
  );
}
