import styles from "./index.module.css";

interface BadgeProps {
  readonly tone: "brand" | "sample";
  readonly detail?: string | undefined;
  readonly testId?: string | undefined;
  readonly children: string;
}

/** A short label on something: the plan that is recommended, or what is only a sample. */
export function Badge({ tone, detail, testId, children }: BadgeProps) {
  return (
    <span className={styles.root} data-tone={tone} data-testid={testId}>
      <span className={styles.name}>{children}</span>
      {detail === undefined ? null : <span>{detail}</span>}
    </span>
  );
}
