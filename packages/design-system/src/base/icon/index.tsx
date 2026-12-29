import { glyphs, type IconName } from "./glyphs";
import styles from "./index.module.css";

interface IconProps {
  readonly name: IconName;
  readonly size?: "small" | "medium" | "large" | undefined;
  readonly isTurned?: boolean | undefined;
}

/** One of Catalyst-One's icons, in the colour of the text beside it; `isTurned` turns it with the reading direction. */
export function Icon({ name, size = "medium", isTurned }: IconProps) {
  return (
    <svg
      className={styles.root}
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      data-size={size}
      data-turned={isTurned}
    >
      <path fillRule="evenodd" clipRule="evenodd" d={glyphs[name]} />
    </svg>
  );
}
