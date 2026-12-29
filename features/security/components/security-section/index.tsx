import { Callout, Grid, Point, Section, SectionHeading } from "@catalyst/design-system";
import { useMessages } from "next-intl";

import { sections } from "@/shared/functions/site/site";

const titleId = "security-title";

/** Six things that are true of the product today, and a remark on what depends on how it is hosted. */
export function SecuritySection() {
  const { security } = useMessages();
  return (
    <Section id={sections.security} labelledBy={titleId}>
      <SectionHeading id={titleId} title={security.title} lede={security.body} />
      <Grid
        columns={3}
        items={security.points.map(({ name, text }) => ({
          id: name,
          content: <Point name={name} text={text} />,
        }))}
      />
      <Callout>{security.note}</Callout>
    </Section>
  );
}
