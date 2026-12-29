import type { Content } from "@/content";
import { type Locale, site } from "@/content/site";

import { BrandMark } from "./marks";
import styles from "./site.module.css";

/** The page's foot: the mark and one line about the product, the page's sections again, and the ways in. */
export function Footer({ content, locale }: { readonly content: Content; readonly locale: Locale }) {
  const { nav, footer } = content;
  return (
    <footer className={`${styles.footer} onInk`}>
      <div className="container">
        <div className={styles.footerGrid}>
          <div className={styles.footerBrand}>
            <span className={styles.brand}>
              <BrandMark />
              <span>{site.name}</span>
            </span>
            <p>{footer.tagline}</p>
          </div>
          <nav className={styles.footerCol} aria-label={footer.product}>
            <h2>{footer.product}</h2>
            <a href="#strata">{nav.strata}</a>
            <a href="#project">{nav.modules}</a>
            <a href="#more">{nav.more}</a>
            <a href="#security">{nav.security}</a>
            <a href="#plans">{nav.plans}</a>
          </nav>
          <nav className={styles.footerCol} aria-label={footer.company}>
            <h2>{footer.company}</h2>
            <a href="#request">{nav.requestAccess}</a>
            <a href={site.signInUrl}>{nav.signIn}</a>
            <a href="#questions">{nav.questions}</a>
          </nav>
        </div>
        <div className={styles.footerEnd}>
          <p>{footer.rights.replace("{year}", String(site.year))}</p>
          <a className="textLink" href={`/${locale}#top`}>
            {footer.top}
          </a>
        </div>
      </div>
    </footer>
  );
}
