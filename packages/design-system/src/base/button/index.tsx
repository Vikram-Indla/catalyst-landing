import type { ReactNode } from "react";

import styles from "./index.module.css";

interface ButtonProps {
  readonly type?: "button" | "submit" | undefined;
  readonly appearance: "primary" | "default";
  readonly isFull?: boolean | undefined;
  readonly isBusy?: boolean | undefined;
  readonly onPress?: (() => void) | undefined;
  readonly children: ReactNode;
}

/** The page's button. While it is busy it keeps its place and its focus, and takes no second press. */
export function Button({
  type = "button",
  appearance,
  isFull,
  isBusy,
  onPress,
  children,
}: ButtonProps) {
  return (
    <button
      type={type}
      className={styles.root}
      aria-disabled={isBusy}
      data-appearance={appearance}
      data-full={isFull}
      onClick={isBusy ? undefined : onPress}
    >
      {children}
    </button>
  );
}
