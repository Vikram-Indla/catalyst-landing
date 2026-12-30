import type { ReactNode } from "react";

import { TextLink } from "../text-link";
import styles from "./index.module.css";

interface LinkGroup {
  readonly title: string;
  readonly links: readonly {
    readonly href: string;
    readonly label: string;
    readonly isAway?: boolean | undefined;
  }[];
}

interface PageFootProps {
  readonly brand: ReactNode;
  readonly tagline: string;
  readonly groups: readonly LinkGroup[];
  readonly rights: string;
  readonly top: { readonly href: string; readonly label: string };
}

/** The end of the page: the brand and one line about it, the page's places again, and the way back up. */
export function PageFoot({ brand, tagline, groups, rights, top }: PageFootProps) {
  return (
    <footer className={styles.root}>
      <div className={styles.inner}>
        <div className={styles.groups}>
          <div className={styles.about}>
            {brand}
            <p>{tagline}</p>
          </div>
          {groups.map(({ title, links }) => (
            <nav key={title} className={styles.group} aria-label={title}>
              <h2 className={styles.title}>{title}</h2>
              {links.map(({ href, label, isAway }) => (
                <TextLink key={href} href={href} look="plain" isAway={isAway}>
                  {label}
                </TextLink>
              ))}
            </nav>
          ))}
        </div>
        <div className={styles.end}>
          <p>{rights}</p>
          <TextLink href={top.href} look="plain">
            {top.label}
          </TextLink>
        </div>
      </div>
    </footer>
  );
}
