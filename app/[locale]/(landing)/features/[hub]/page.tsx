import { Landmark, Page, SkipLink } from "@catalyst/design-system";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AiSection } from "@/features/ai/components/ai-section";
import { InsideSection } from "@/features/hubs/components/inside-section";
import { OthersSection } from "@/features/hubs/components/others-section";
import { RequestSection } from "@/features/request-access/components/request-section";
import { PageFooter } from "@/features/shell/components/page-footer";
import { PageHeader } from "@/features/shell/components/page-header";
import { HubStory } from "@/features/story/components/hub-story";
import { hubPath, hubSlugs, isHub } from "@/shared/functions/hubs/hubs";
import { sections } from "@/shared/functions/site/site";
import { isLocale } from "@/shared/i18n/locale";
import { messagesFor } from "@/shared/i18n/messages";

interface PageProps {
  readonly params: Promise<{ readonly locale: string; readonly hub: string }>;
}

export function generateStaticParams() {
  return hubSlugs.map((hub) => ({ hub }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, hub } = await params;
  if (!isLocale(locale) || !isHub(hub)) return {};
  const path = hubPath(hub);
  return {
    ...messagesFor(locale).hubs[hub].meta,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: { en: `/en${path}`, ar: `/ar${path}` },
    },
  };
}

export default async function HubPage({ params }: PageProps) {
  const { locale, hub } = await params;
  if (!isLocale(locale) || !isHub(hub)) notFound();
  return (
    <Page>
      <SkipLink href={`#${sections.main}`}>{messagesFor(locale).shell.nav.skip}</SkipLink>
      <PageHeader locale={locale} hub={hub} />
      <Landmark id={sections.main}>
        <HubStory hub={hub} />
        <AiSection hub={hub} />
        <InsideSection hub={hub} />
        <OthersSection hub={hub} />
        <RequestSection />
      </Landmark>
      <PageFooter locale={locale} />
    </Page>
  );
}
