import type { Content } from "@/content";
import { priceText, pricing } from "@/content/plans";
import type { Locale } from "@/content/site";

import { CheckIcon } from "../site/marks";
import styles from "./sections.module.css";

interface PlansProps {
  readonly content: Content;
  readonly locale: Locale;
}

/** The three plans from `content/plans.ts`. The highlighted plan carries the section's one main button. */
export function Plans({ content, locale }: PlansProps) {
  const { plans, nav } = content;
  return (
    <section className="section" data-band id="plans" aria-labelledby="plans-title">
      <div className="container">
        <div className="sectionHead">
          <p className="eyebrow">{plans.eyebrow}</p>
          <h2 id="plans-title" className="title">
            {plans.title}
          </h2>
          <p className="lede">{plans.body}</p>
          {pricing.showSampleLabel ? (
            <p className={styles.sample} data-testid="sample-prices">
              <strong>{plans.sample}</strong>
              <span>{plans.sampleHint}</span>
            </p>
          ) : null}
        </div>
        <ul className={styles.planGrid}>
          {pricing.plans.map((plan) => (
            <li key={plan.id} className={styles.plan} data-highlighted={plan.highlighted}>
              <div className={styles.planHead}>
                <h3>{plan.name[locale]}</h3>
                {plan.highlighted ? <span className={styles.badge}>{plans.recommended}</span> : null}
              </div>
              <p className={styles.planSummary}>{plan.summary[locale]}</p>
              <p className={styles.price}>
                <span className={plan.price.kind === "amount" ? "num" : undefined}>{priceText(plan, locale)}</span>
                <small>{plan.price.kind === "amount" ? pricing.period[locale] : plan.priceNote?.[locale]}</small>
              </p>
              <a href="#request" className="btn" data-look={plan.highlighted ? "primary" : "quiet"} data-wide>
                {nav.requestAccess}
                <span className="srOnly">: {plan.name[locale]}</span>
              </a>
              <ul className={styles.ticks} aria-label={`${plans.includes}: ${plan.name[locale]}`}>
                {plan.features.map((feature) => (
                  <li key={feature.en}>
                    <CheckIcon width={16} height={16} />
                    <span>{feature[locale]}</span>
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
