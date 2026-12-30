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
import { useLocale, useMessages } from "next-intl";

import { hubLooks, hubPath, hubSlugs } from "@/shared/functions/hubs/hubs";
import { nth } from "@/shared/functions/list/list";
import { sections } from "@/shared/functions/site/site";

import { workTypes } from "../../logic/work-types";

const titleId = "more-title";

function named(names: readonly string[], looks: readonly Omit<Tag, "name">[]): readonly Tag[] {
  return names.map((name, index) => ({ name, ...nth(looks, index) }));
}

interface HubProps {
  readonly name: string;
  readonly text: string;
  readonly items: readonly string[];
}

function Hub({ name, text, items }: HubProps) {
  return (
    <Card>
      <Heading as="h3" size="card">
        {name}
      </Heading>
      <Text tone="subtle">{text}</Text>
      <TickList items={items} />
    </Card>
  );
}

/** What is around STRATA and what it all shares: the hubs of the daily work, the kinds of work item, planning and people, and administration. */
export function CoverageSection() {
  const { coverage, shell } = useMessages();
  const locale = useLocale();
  const hubs = hubSlugs.map((slug) => ({
    name: shell.hubs[slug].name,
    href: `/${locale}${hubPath(slug)}`,
    ...hubLooks[slug],
  }));
  const lists = [
    { label: coverage.dailyLabel, body: coverage.dailyBody, items: hubs },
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
            content: <Hub name={name} text={text} items={items} />,
          }))}
        />
      </Stack>
    </Section>
  );
}
