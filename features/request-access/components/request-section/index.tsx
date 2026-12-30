import {
  Heading,
  NumberedSteps,
  Section,
  SectionHeading,
  Split,
  Stack,
  Text,
  TextLink,
} from "@catalyst/design-system";
import { useMessages } from "next-intl";

import { sections, signInPath } from "@/shared/functions/site/site";

import { RequestForm } from "../request-form";

const titleId = "request-title";

/** The last section: what happens after a request, beside the form that makes one. */
export function RequestSection() {
  const { "request-access": words, shell } = useMessages();
  return (
    <Section id={sections.request} labelledBy={titleId} isBand>
      <Split
        start={
          <>
            <SectionHeading id={titleId} title={words.title} lede={words.body} />
            <Stack gap="200">
              <Heading as="h3" size="item">
                {words.asideTitle}
              </Heading>
              <NumberedSteps items={words.aside} />
              <Text tone="subtle">
                {words.haveAccount}{" "}
                <TextLink href={signInPath} isAway>
                  {shell.nav.signIn}
                </TextLink>
              </Text>
            </Stack>
          </>
        }
        end={<RequestForm labelledBy={titleId} />}
      />
    </Section>
  );
}
