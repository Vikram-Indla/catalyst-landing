import Link from "next/link";

import { Icon } from "../icon";
import styles from "../icon-button/index.module.css";

interface LanguageLinkProps {
  readonly href: string;
  readonly lang: string;
  readonly label: string;
  readonly children: string;
}

/** The same page in the other language, named in that language; a phone shows only the globe. */
export function LanguageLink({ href, lang, label, children }: LanguageLinkProps) {
  return (
    <Link href={href} className={styles.root} lang={lang} aria-label={label}>
      <Icon name="globe" />
      <span className={styles.words}>{children}</span>
    </Link>
  );
}
