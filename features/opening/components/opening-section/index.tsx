import {
  ButtonLink,
  Heading,
  Inline,
  OpeningFrame,
  Stack,
  Text,
  TextLink,
} from "@catalyst/design-system";
import { useMessages } from "next-intl";

import { sections } from "@/shared/functions/site/site";
import type { Locale } from "@/shared/i18n/locale";

import { ProductScreen } from "../product-screen";

interface OpeningSectionProps {
  readonly locale: Locale;
}

const titleId = "opening-title";

/** The first view: what Catalyst is in one sentence, and the product itself, open on one goal. */
export function OpeningSection({ locale }: OpeningSectionProps) {
  const { opening } = useMessages();
  return (
    <OpeningFrame
      id={sections.top}
      labelledBy={titleId}
      title={
        <Heading as="h1" size="display" id={titleId}>
          {opening.title}
        </Heading>
      }
      aside={
        <Stack gap="300">
          <Text size="lede" tone="subtle">
            {opening.lede}
          </Text>
          <Inline>
            <ButtonLink href={`#${sections.request}`} appearance="primary">
              {opening.primary}
            </ButtonLink>
            <TextLink href={`#${sections.story}`} look="arrow">
              {opening.secondary}
            </TextLink>
          </Inline>
        </Stack>
      }
    >
      <ProductScreen locale={locale} />
    </OpeningFrame>
  );
}
