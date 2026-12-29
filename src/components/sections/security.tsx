import type { Content } from "@/content";

import styles from "./sections.module.css";

/** Security and governance: six things that are true of the product today, and a note on what depends on deployment. */
export function Security({ security }: { readonly security: Content["security"] }) {
  return (
    <section className="section" id="security" aria-labelledby="security-title">
      <div className="container">
        <div className="sectionHead">
          <p className="eyebrow">{security.eyebrow}</p>
          <h2 id="security-title" className="title">
            {security.title}
          </h2>
          <p className="lede">{security.body}</p>
        </div>
        <ul className={styles.pointGrid}>
          {security.points.map((point) => (
            <li key={point.name} className={styles.point}>
              <h3>{point.name}</h3>
              <p>{point.text}</p>
            </li>
          ))}
        </ul>
        <p className={styles.sectionNote}>{security.note}</p>
      </div>
    </section>
  );
}
