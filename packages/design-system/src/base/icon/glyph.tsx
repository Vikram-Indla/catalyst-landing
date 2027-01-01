import styles from "./index.module.css";

interface GlyphProps {
  readonly path: string;
  readonly size?: "small" | "medium" | "large" | undefined;
  readonly isTurned?: boolean | undefined;
}

/** One path on a 16 by 16 grid, in the colour of the text beside it. */
export function Glyph({ path, size = "medium", isTurned }: GlyphProps) {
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
      <path fillRule="evenodd" clipRule="evenodd" d={path} />
    </svg>
  );
}
