import { DraftCard, Grid, Point, Section, SectionHeading, Split } from "@catalyst/design-system";
import { useLocale, useMessages } from "next-intl";

import type { HubSlug } from "@/shared/functions/hubs/hubs";
import { sections } from "@/shared/functions/site/site";
import { directionOf } from "@/shared/i18n/locale";

import { Robot } from "./robot.client";

const titleId = "ai-title";

interface AiSectionProps {
  readonly hub?: HubSlug | undefined;
}

/** What AI does in a hub, or in all of them, beside one example: what someone typed and what came back. STRATA has none. */
export function AiSection({ hub }: AiSectionProps) {
  const { ai } = useMessages();
  const { title, points, example } = hub === undefined ? ai.home : ai.hubs[hub];
  return (
    <Section id={sections.ai} labelledBy={titleId} isBand>
      <SectionHeading
        id={titleId}
        title={title}
        lede={hub === undefined ? ai.home.body : undefined}
      />
      <Split
        align="center"
        start={
          <>
            <Robot isRtl={directionOf(useLocale()) === "rtl"} />
            <DraftCard
              given={{ label: ai.given, text: example.given }}
              made={{ label: example.label, lines: example.made }}
              note={ai.kept}
            />
          </>
        }
        end={
          <Grid
            columns={hub === undefined ? 2 : 1}
            items={points.map((point) => ({ id: point.name, content: <Point {...point} /> }))}
          />
        }
      />
    </Section>
  );
}
