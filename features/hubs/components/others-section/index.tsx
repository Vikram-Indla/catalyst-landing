import { Grid, PlaceLink, Section, SectionHeading } from "@catalyst/design-system";
import { useLocale, useMessages } from "next-intl";

import { hubLooks, hubPath, type HubSlug, hubSlugs } from "@/shared/functions/hubs/hubs";
import { sections } from "@/shared/functions/site/site";

const titleId = "others-title";

interface OthersSectionProps {
  readonly hub: HubSlug;
}

/** The way on from a hub's page: STRATA first, then the other hubs. */
export function OthersSection({ hub }: OthersSectionProps) {
  const { shell, hubs } = useMessages();
  const locale = useLocale();
  const others = hubSlugs.filter((slug) => slug !== hub);
  const strata = { ...shell.strata, icon: "objective", tone: "blue" } as const;
  return (
    <Section id={sections.others} labelledBy={titleId} isBand>
      <SectionHeading id={titleId} title={hubs.others} lede={hubs.othersBody} />
      <Grid
        columns={4}
        items={[
          {
            id: "strata",
            content: <PlaceLink {...strata} href={`/${locale}`} look="card" />,
          },
          ...others.map((slug) => ({
            id: slug,
            content: (
              <PlaceLink
                {...shell.hubs[slug]}
                {...hubLooks[slug]}
                href={`/${locale}${hubPath(slug)}`}
                look="card"
              />
            ),
          })),
        ]}
      />
    </Section>
  );
}
