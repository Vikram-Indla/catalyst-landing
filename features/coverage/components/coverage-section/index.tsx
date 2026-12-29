import {
  Card,
  Grid,
  Heading,
  Section,
  SectionHeading,
  Split,
  Stack,
  TagList,
  Text,
  TickList,
} from "@catalyst/design-system";
import { useMessages } from "next-intl";

import { nth } from "@/shared/functions/list/list";
import { sections } from "@/shared/functions/site/site";

import { workTypes } from "../../logic/work-types";

const titleId = "more-title";

/** What the modules share: the kinds of work item, planning and people, and administration. */
export function CoverageSection() {
  const { coverage } = useMessages();
  const types = coverage.types.map((name, index) => ({ name, ...nth(workTypes, index) }));
  return (
    <Section id={sections.more} labelledBy={titleId}>
      <SectionHeading id={titleId} title={coverage.title} lede={coverage.body} />
      <Stack gap="300">
        <Card>
          <Split
            share="end"
            align="center"
            start={
              <Stack gap="050">
                <Heading as="h3" size="item">
                  {coverage.typesLabel}
                </Heading>
                <Text tone="subtle">{coverage.typesBody}</Text>
              </Stack>
            }
            end={<TagList label={coverage.typesLabel} items={types} />}
          />
        </Card>
        <Grid
          columns={2}
          items={coverage.hubs.map(({ name, text, items }) => ({
            id: name,
            content: (
              <Card>
                <Heading as="h3" size="card">
                  {name}
                </Heading>
                <Text tone="subtle">{text}</Text>
                <TickList items={items} />
              </Card>
            ),
          }))}
        />
      </Stack>
    </Section>
  );
}
