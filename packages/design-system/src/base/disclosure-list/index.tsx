import styles from "./index.module.css";

interface DisclosureListProps {
  readonly items: readonly { readonly title: string; readonly body: string }[];
}

/** Questions that open on their own, the first already open; no script is needed. */
export function DisclosureList({ items }: DisclosureListProps) {
  return (
    <div className={styles.root}>
      {items.map(({ title, body }, index) => (
        <details key={title} className={styles.item} open={index === 0}>
          <summary className={styles.title}>
            <span>{title}</span>
            <span className={styles.sign} aria-hidden="true" />
          </summary>
          <p className={styles.body}>{body}</p>
        </details>
      ))}
    </div>
  );
}
