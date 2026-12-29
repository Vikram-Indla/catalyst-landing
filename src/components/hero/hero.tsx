import { ArrowIcon } from "@/components/site/marks";
import type { Content } from "@/content";

import styles from "./hero.module.css";
import { Screen } from "./screen";

/** The first view: what Catalyst is in one sentence, and the product itself, open on one goal. */
export function Hero({ content, rtl }: { readonly content: Content; readonly rtl: boolean }) {
  const { hero } = content;
  return (
    <section className={styles.hero} id="top" aria-labelledby="hero-title">
      <div className={`container ${styles.words}`}>
        <h1 id="hero-title" className="display">
          {hero.title}
        </h1>
        <div className={styles.side}>
          <p className="lede">{hero.lede}</p>
          <div className={styles.actions}>
            <a href="#request" className="btn" data-look="primary">
              {hero.primary}
            </a>
            <a href="#story" className="textLink">
              {hero.secondary}
              <ArrowIcon className="arrow" />
            </a>
          </div>
        </div>
      </div>
      <div className={`container ${styles.show}`}>
        <Screen content={content} rtl={rtl} />
        <p className={styles.example}>{hero.example}</p>
      </div>
      <span className={styles.line} aria-hidden />
    </section>
  );
}
