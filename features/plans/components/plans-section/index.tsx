import { Badge, Grid, Section, SectionHeading } from "@catalyst/design-system";
import { useMessages } from "next-intl";

import { sections } from "@/shared/functions/site/site";
import type { Locale } from "@/shared/i18n/locale";

import { pricing } from "../../plans";
import { PlanCard } from "../plan-card";

interface PlansSectionProps {
  readonly locale: Locale;
}

const titleId = "plans-title";

/** The plans and prices of `features/plans/plans.ts`, marked as samples until they are agreed. */
export function PlansSection({ locale }: PlansSectionProps) {
  const { plans } = useMessages();
  return (
    <Section id={sections.plans} labelledBy={titleId} isBand>
      <SectionHeading id={titleId} title={plans.title} lede={plans.body}>
        {pricing.showSampleLabel ? (
          <Badge tone="sample" detail={plans.sampleHint} testId="sample-prices">
            {plans.sample}
          </Badge>
        ) : null}
      </SectionHeading>
      <Grid
        columns={3}
        items={pricing.plans.map((plan) => ({
          id: plan.id,
          content: <PlanCard plan={plan} locale={locale} />,
        }))}
      />
    </Section>
  );
}
