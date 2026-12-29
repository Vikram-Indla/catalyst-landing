import styles from "./index.module.css";

interface HeadingProps {
  readonly size: "display" | "title" | "card" | "item";
  readonly as: "h1" | "h2" | "h3";
  readonly id?: string | undefined;
  readonly children: string;
}

/** A heading: `as` sets its place in the outline, `size` how it looks. */
export function Heading({ size, as: Tag, id, children }: HeadingProps) {
  return (
    <Tag id={id} className={styles.root} data-size={size}>
      {children}
    </Tag>
  );
}
