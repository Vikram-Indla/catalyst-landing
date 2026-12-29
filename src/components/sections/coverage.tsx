import type { Content } from "@/content";

import { CheckIcon } from "../site/marks";
import styles from "./sections.module.css";

/** What the modules share: the work item types, planning and people, administration, and STRATA above them. */
export function Coverage({ coverage }: { readonly coverage: Content["coverage"] }) {
  return (
    <section className="section" id="more" aria-labelledby="more-title">
      <div className="container">
        <div className="sectionHead">
          <h2 id="more-title" className="title">
            {coverage.title}
          </h2>
          <p className="lede">{coverage.body}</p>
        </div>

        <div className={styles.types}>
          <div>
            <h3>{coverage.typesLabel}</h3>
            <p>{coverage.typesBody}</p>
          </div>
          <ul aria-label={coverage.typesLabel}>
            {coverage.types.map((type) => (
              <li key={type}>{type}</li>
            ))}
          </ul>
        </div>

        <ul className={styles.hubGrid}>
          {coverage.hubs.map((hub) => (
            <li key={hub.name} className={styles.card}>
              <h3>{hub.name}</h3>
              <p>{hub.text}</p>
              <ul className={styles.ticks}>
                {hub.items.map((item) => (
                  <li key={item}>
                    <CheckIcon width={16} height={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}
