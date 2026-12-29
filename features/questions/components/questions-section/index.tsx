import { DisclosureList, Section, SectionHeading, Split } from "@catalyst/design-system";
import { useMessages } from "next-intl";

import { sections } from "@/shared/functions/site/site";

const titleId = "questions-title";

/** What people ask first, and a short answer to each. */
export function QuestionsSection() {
  const { questions } = useMessages();
  return (
    <Section id={sections.questions} labelledBy={titleId}>
      <Split
        share="end"
        start={<SectionHeading id={titleId} title={questions.title} />}
        end={<DisclosureList items={questions.items.map(({ q, a }) => ({ title: q, body: a }))} />}
      />
    </Section>
  );
}
