import { Grid, Point, Section, SectionHeading } from "@catalyst/design-system";
import { useMessages } from "next-intl";

import type { HubSlug } from "@/shared/functions/hubs/hubs";
import { sections } from "@/shared/functions/site/site";

const titleId = "inside-title";

interface InsideSectionProps {
  readonly hub: HubSlug;
}

/** What a hub holds, in six plain points, for the visitor who has read its story. */
export function InsideSection({ hub }: InsideSectionProps) {
  const { title, points } = useMessages().hubs[hub].inside;
  return (
    <Section id={sections.inside} labelledBy={titleId}>
      <SectionHeading id={titleId} title={title} />
      <Grid
        columns={3}
        items={points.map((point) => ({ id: point.name, content: <Point {...point} /> }))}
      />
    </Section>
  );
}
