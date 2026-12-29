import type { Content } from "@/content";

import styles from "./sections.module.css";

/** How the modules join up: five steps along one line, from setting direction to deciding on the result. */
export function Flow({ flow }: { readonly flow: Content["flow"] }) {
  return (
    <section className="section" data-band id="flow" aria-labelledby="flow-title">
      <div className="container">
        <div className="sectionHead">
          <p className="eyebrow">{flow.eyebrow}</p>
          <h2 id="flow-title" className="title">
            {flow.title}
          </h2>
          <p className="lede">{flow.body}</p>
        </div>
        <ol className={styles.steps}>
          {flow.steps.map((step, i) => (
            <li key={step.name} className={styles.step}>
              <span className="num" aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{step.name}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
