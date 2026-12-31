import { Landmark, Page, SkipLink } from "@catalyst/design-system";
import { notFound } from "next/navigation";

import { CoverageSection } from "@/features/coverage/components/coverage-section";
import { OpeningSection } from "@/features/opening/components/opening-section";
import { PlansSection } from "@/features/plans/components/plans-section";
import { QuestionsSection } from "@/features/questions/components/questions-section";
import { RequestSection } from "@/features/request-access/components/request-section";
import { SectorsSection } from "@/features/sectors/components/sectors-section";
import { SecuritySection } from "@/features/security/components/security-section";
import { PageFooter } from "@/features/shell/components/page-footer";
import { PageHeader } from "@/features/shell/components/page-header";
import { StorySection } from "@/features/story/components/story-section";
import { sections } from "@/shared/functions/site/site";
import { isLocale } from "@/shared/i18n/locale";
import { messagesFor } from "@/shared/i18n/messages";

interface PageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

export default async function LandingPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <Page>
      <SkipLink href={`#${sections.main}`}>{messagesFor(locale).shell.nav.skip}</SkipLink>
      <PageHeader locale={locale} />
      <Landmark id={sections.main}>
        <OpeningSection />
        <SectorsSection />
        <StorySection />
        <CoverageSection />
        <SecuritySection />
        <PlansSection locale={locale} />
        <QuestionsSection />
        <RequestSection />
      </Landmark>
      <PageFooter locale={locale} />
    </Page>
  );
}
