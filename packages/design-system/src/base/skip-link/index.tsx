import styles from "./index.module.css";

interface SkipLinkProps {
  readonly href: string;
  readonly children: string;
}

/** The first stop of the keyboard: it shows when focused and jumps past the top bar. */
export function SkipLink({ href, children }: SkipLinkProps) {
  return (
    <a className={styles.root} href={href}>
      {children}
    </a>
  );
}
