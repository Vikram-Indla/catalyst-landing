import type { Ref } from "react";

import { Icon } from "../icon";
import type { IconName } from "../icon/glyphs";
import styles from "./index.module.css";

interface IconButtonProps {
  readonly ref?: Ref<HTMLButtonElement> | undefined;
  readonly icon: IconName;
  readonly label: string;
  readonly controls?: string | undefined;
  readonly isExpanded?: boolean | undefined;
  readonly onPress: () => void;
}

/** A button that is only a picture; its name is for a screen reader. */
export function IconButton({ ref, icon, label, controls, isExpanded, onPress }: IconButtonProps) {
  return (
    <button
      ref={ref}
      type="button"
      className={styles.root}
      aria-label={label}
      aria-controls={controls}
      aria-expanded={isExpanded}
      onClick={onPress}
    >
      <Icon name={icon} />
    </button>
  );
}
