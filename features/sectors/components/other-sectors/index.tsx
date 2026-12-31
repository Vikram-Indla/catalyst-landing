import { Grid, PlaceLink, Section, SectionHeading } from "@catalyst/design-system";
import { useLocale, useMessages } from "next-intl";

import {
  sectorLooks,
  sectorPath,
  type SectorSlug,
  sectorSlugs,
} from "@/shared/functions/sectors/sectors";
import { sections } from "@/shared/functions/site/site";

const titleId = "others-title";

interface OtherSectorsProps {
  readonly sector: SectorSlug;
}

/** The way from one sector's page to the others. */
export function OtherSectors({ sector }: OtherSectorsProps) {
  const { shell, sectors } = useMessages();
  const locale = useLocale();
  return (
    <Section id={sections.others} labelledBy={titleId}>
      <SectionHeading id={titleId} title={sectors.others} lede={sectors.othersBody} />
      <Grid
        columns={2}
        items={sectorSlugs
          .filter((slug) => slug !== sector)
          .map((slug) => ({
            id: slug,
            content: (
              <PlaceLink
                {...shell.sectors[slug]}
                {...sectorLooks[slug]}
                href={`/${locale}${sectorPath(slug)}`}
                look="card"
              />
            ),
          }))}
      />
    </Section>
  );
}
