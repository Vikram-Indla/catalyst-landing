import {
  Card,
  Grid,
  PlaceLink,
  Section,
  SectionHeading,
  Text,
  TextLink,
  TickList,
} from "@catalyst/design-system";
import { useLocale, useMessages } from "next-intl";

import {
  sectorLooks,
  sectorPath,
  type SectorSlug,
  sectorSlugs,
} from "@/shared/functions/sectors/sectors";
import { sections } from "@/shared/functions/site/site";

const titleId = "sectors-title";

function SectorCard({ sector }: { readonly sector: SectorSlug }) {
  const { shell, sectors } = useMessages();
  const { ask, worries } = sectors[sector];
  const href = `/${useLocale()}${sectorPath(sector)}`;
  return (
    <Card
      foot={
        <TextLink href={href} look="arrow">
          {sectors.home.action}
        </TextLink>
      }
    >
      <PlaceLink {...shell.sectors[sector]} {...sectorLooks[sector]} href={href} look="plain" />
      <Text>{ask}</Text>
      <TickList label={shell.sectors[sector].name} mark="worry" items={worries} />
    </Card>
  );
}

/** Asks the visitor where they work, names the problems they will know, and leads to the page that solves them. */
export function SectorsSection() {
  const { home } = useMessages().sectors;
  return (
    <Section id={sections.sectors} labelledBy={titleId}>
      <SectionHeading id={titleId} title={home.title} lede={home.lede} />
      <Grid
        columns={3}
        items={sectorSlugs.map((sector) => ({
          id: sector,
          content: <SectorCard sector={sector} />,
        }))}
      />
    </Section>
  );
}
