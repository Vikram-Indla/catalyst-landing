import type { ReactNode } from "react";

import styles from "./index.module.css";

interface FormPanelProps {
  readonly labelledBy: string;
  readonly isBusy?: boolean | undefined;
  readonly onSubmit: () => void;
  readonly children: ReactNode;
}

/** A form on its card. The page checks the fields itself, so the browser's own bubbles stay away. */
export function FormPanel({ labelledBy, isBusy, onSubmit, children }: FormPanelProps) {
  return (
    <form
      className={styles.root}
      noValidate
      aria-labelledby={labelledBy}
      aria-busy={isBusy}
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      {children}
    </form>
  );
}
