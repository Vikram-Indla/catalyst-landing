import { BeforeAfter, Grid, Section, SectionHeading, TagList } from "@catalyst/design-system";
import { useLocale, useMessages } from "next-intl";

import { hubLooks, hubPath } from "@/shared/functions/hubs/hubs";
import { nth } from "@/shared/functions/list/list";
import type { SectorSlug } from "@/shared/functions/sectors/sectors";
import { sections } from "@/shared/functions/site/site";

import { type Answer, answers } from "../../logic/answers";

const titleId = "problems-title";

interface ProblemsSectionProps {
  readonly sector: SectorSlug;
}

/** Every problem a sector knows, how it is today and with Catalyst, and the parts of Catalyst that make the difference. */
export function ProblemsSection({ sector }: ProblemsSectionProps) {
  const { shell, sectors } = useMessages();
  const locale = useLocale();
  const { path } = sectors;
  const { title, items } = sectors[sector].problems;
  const tagOf = (part: Answer) =>
    part === "strata"
      ? ({ name: shell.strata.name, href: `/${locale}`, icon: "objective", tone: "blue" } as const)
      : { name: shell.hubs[part].name, href: `/${locale}${hubPath(part)}`, ...hubLooks[part] };
  return (
    <Section id={sections.problems} labelledBy={titleId}>
      <SectionHeading id={titleId} title={title} lede={path.lede} />
      <Grid
        columns={2}
        items={items.map(({ name, today, after }, n) => ({
          id: name,
          content: (
            <BeforeAfter
              name={name}
              before={{ label: path.today, text: today }}
              after={{ label: path.after, text: after }}
            >
              <TagList label={path.helps} items={nth(answers[sector], n).map(tagOf)} />
            </BeforeAfter>
          ),
        }))}
      />
    </Section>
  );
}
