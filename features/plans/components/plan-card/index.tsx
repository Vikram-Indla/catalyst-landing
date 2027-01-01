import {
  Badge,
  ButtonLink,
  FlipCard,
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

const sides = { basic: "start", pro: "middle", enterprise: "end" } as const;

/** One plan as a card to turn over: what it costs and who it is for in front, what it holds on the back. The recommended one stands nearer and has the section's main button. */
export function PlanCard({ plan, locale }: PlanCardProps) {
  const { plans, shell } = useMessages();
  const name = plan.name[locale];
  return (
    <FlipCard
      side={sides[plan.id]}
      isChosen={plan.isRecommended}
      labels={{ open: plans.open, close: plans.close }}
      front={
        <>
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
        </>
      }
      back={
        <>
          <Text size="lede">{name}</Text>
          <TickList
            label={`${plans.includes}: ${name}`}
            items={plan.features.map((line) => line[locale])}
          />
        </>
      }
    />
  );
}
