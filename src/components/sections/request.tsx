import type { Content } from "@/content";
import { site } from "@/content/site";

import { RequestForm } from "./request-form";
import styles from "./sections.module.css";

/** The last section: what happens after a request, beside the form that makes one. */
export function Request({ content }: { readonly content: Content }) {
  const { request, nav } = content;
  return (
    <section className="section" data-band id="request" aria-labelledby="request-title">
      <div className={`container ${styles.request}`}>
        <div className={styles.requestAside}>
          <p className="eyebrow">{request.eyebrow}</p>
          <h2 id="request-title" className="title">
            {request.title}
          </h2>
          <p className="lede">{request.body}</p>
          <h3>{request.asideTitle}</h3>
          <ol className={styles.next}>
            {request.aside.map((step, i) => (
              <li key={step}>
                <span className="num" aria-hidden>
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <p className={styles.have}>
            {request.haveAccount}{" "}
            <a href={site.signInUrl} className={styles.inlineLink}>
              {nav.signIn}
            </a>
          </p>
        </div>
        <RequestForm words={request} />
      </div>
    </section>
  );
}
