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

import { ProductScreen } from "../product-screen";

const titleId = "opening-title";

/** The first view: what Catalyst is in one sentence, and the product itself, open on its Command Centre. */
export function OpeningSection() {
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
      <ProductScreen />
    </OpeningFrame>
  );
}
