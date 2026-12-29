import Link from "next/link";

import { Logo } from "../logo";
import styles from "./index.module.css";

interface BrandProps {
  readonly name: string;
  readonly href: string;
  readonly label: string;
}

/** The mark and the product's name, which lead to the page's first screen. */
export function Brand({ name, href, label }: BrandProps) {
  return (
    <Link href={href} className={styles.root} aria-label={label}>
      <Logo />
      <span>{name}</span>
    </Link>
  );
}
