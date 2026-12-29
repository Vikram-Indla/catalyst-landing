import {
  Card,
  Grid,
  Heading,
  Section,
  SectionHeading,
  Split,
  Stack,
  type Tag,
  TagList,
  Text,
  TickList,
} from "@catalyst/design-system";
import { useMessages } from "next-intl";

import { nth } from "@/shared/functions/list/list";
import { sections } from "@/shared/functions/site/site";

import { hubs } from "../../logic/hubs";
import { workTypes } from "../../logic/work-types";

const titleId = "more-title";

function named(names: readonly string[], looks: readonly Omit<Tag, "name">[]): readonly Tag[] {
  return names.map((name, index) => ({ name, ...nth(looks, index) }));
}

/** What is around STRATA and what it all shares: the hubs of the daily work, the kinds of work item, planning and people, and administration. */
export function CoverageSection() {
  const { coverage } = useMessages();
  const lists = [
    { label: coverage.dailyLabel, body: coverage.dailyBody, items: named(coverage.daily, hubs) },
    {
      label: coverage.typesLabel,
      body: coverage.typesBody,
      items: named(coverage.types, workTypes),
    },
  ];
  return (
    <Section id={sections.more} labelledBy={titleId}>
      <SectionHeading id={titleId} title={coverage.title} lede={coverage.body} />
      <Stack gap="300">
        {lists.map(({ label, body, items }) => (
          <Card key={label}>
            <Split
              share="end"
              align="center"
              start={
                <Stack gap="050">
                  <Heading as="h3" size="item">
                    {label}
                  </Heading>
                  <Text tone="subtle">{body}</Text>
                </Stack>
              }
              end={<TagList label={label} items={items} />}
            />
          </Card>
        ))}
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
