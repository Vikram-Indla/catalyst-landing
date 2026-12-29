import {
  Badge,
  ButtonLink,
  Card,
  Heading,
  Inline,
  Price,
  Text,
  TickList,
  VisuallyHidden,
} from "@catalyst/design-system";
import { useMessages } from "next-intl";

import { sections } from "@/shared/functions/site/site";
import type { Locale } from "@/shared/i18n/locale";

import { priceNote, priceText } from "../../logic/price-text";
import type { Plan } from "../../plans";

interface PlanCardProps {
  readonly plan: Plan;
  readonly locale: Locale;
}

/** One plan: who it is for, what it costs and what it holds. The recommended one has the section's main button. */
export function PlanCard({ plan, locale }: PlanCardProps) {
  const { plans, shell } = useMessages();
  const name = plan.name[locale];
  return (
    <Card tone={plan.isRecommended ? "chosen" : "sunken"}>
      <Inline spread="between">
        <Heading as="h3" size="card">
          {name}
        </Heading>
        {plan.isRecommended ? <Badge tone="brand">{plans.recommended}</Badge> : null}
      </Inline>
      <Text tone="subtle" reserveLines={2}>
        {plan.summary[locale]}
      </Text>
      <Price amount={priceText(plan, locale)} note={priceNote(plan, locale)} />
      <ButtonLink
        href={`#${sections.request}`}
        appearance={plan.isRecommended ? "primary" : "default"}
        isFull
      >
        {shell.nav.requestAccess}
        <VisuallyHidden>{`: ${name}`}</VisuallyHidden>
      </ButtonLink>
      <TickList
        label={`${plans.includes}: ${name}`}
        items={plan.features.map((line) => line[locale])}
      />
    </Card>
  );
}
