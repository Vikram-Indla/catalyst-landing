import type { Content } from "@/content";

import styles from "./sections.module.css";

/** Questions and answers. Each opens on its own with the keyboard or a click; no script needed. */
export function Faq({ faq }: { readonly faq: Content["faq"] }) {
  return (
    <section className="section" id="questions" aria-labelledby="questions-title">
      <div className={`container ${styles.faq}`}>
        <div className="sectionHead">
          <p className="eyebrow">{faq.eyebrow}</p>
          <h2 id="questions-title" className="title">
            {faq.title}
          </h2>
        </div>
        <div className={styles.faqList}>
          {faq.items.map((item, i) => (
            <details key={item.q} className={styles.faqItem} open={i === 0}>
              <summary>
                <span>{item.q}</span>
                <span className={styles.plus} aria-hidden />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
