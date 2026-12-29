import styles from "./index.module.css";

interface LogoProps {
  readonly size?: "small" | "medium" | undefined;
}

/** The Catalyst mark on its tile. It says nothing to a screen reader: the name stands beside it. */
export function Logo({ size = "medium" }: LogoProps) {
  return (
    <svg className={styles.root} viewBox="0 0 24 24" aria-hidden="true" data-size={size}>
      <rect className={styles.tile} width="24" height="24" rx="6" />
      <path
        className={styles.mark}
        d="M19.7719 9.38919V4.40527H12.1536L10.9433 5.97165L9.87528 4.40527H7.24093C1.82981 10.4999 4.9863 17.0549 7.24093 19.5706H19.7719V14.5155H13.0792L11.0857 17.5771C8.00987 12.7355 9.80409 8.15508 11.0857 6.47004L13.0792 9.38919H19.7719Z"
      />
    </svg>
  );
}
