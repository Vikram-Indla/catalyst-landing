import type { ReactNode } from "react";

import styles from "../button/index.module.css";

interface ButtonLinkProps {
  readonly href: string;
  readonly appearance: "primary" | "default";
  readonly isFull?: boolean | undefined;
  readonly children: ReactNode;
}

/** A link that looks like the page's button: it goes somewhere. */
export function ButtonLink({ href, appearance, isFull, children }: ButtonLinkProps) {
  return (
    <a href={href} className={styles.root} data-appearance={appearance} data-full={isFull}>
      {children}
    </a>
  );
}
