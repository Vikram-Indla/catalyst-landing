import { Landmark, Page, SkipLink } from "@catalyst/design-system";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { RequestSection } from "@/features/request-access/components/request-section";
import { OtherSectors } from "@/features/sectors/components/other-sectors";
import { ProblemsSection } from "@/features/sectors/components/problems-section";
import { SecuritySection } from "@/features/security/components/security-section";
import { PageFooter } from "@/features/shell/components/page-footer";
import { PageHeader } from "@/features/shell/components/page-header";
import { TaleStory } from "@/features/story/components/tale-story";
import { isSector, sectorPath, sectorSlugs } from "@/shared/functions/sectors/sectors";
import { sections } from "@/shared/functions/site/site";
import { isLocale } from "@/shared/i18n/locale";
import { messagesFor } from "@/shared/i18n/messages";

interface PageProps {
  readonly params: Promise<{ readonly locale: string; readonly sector: string }>;
}

export function generateStaticParams() {
  return sectorSlugs.map((sector) => ({ sector }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, sector } = await params;
  if (!isLocale(locale) || !isSector(sector)) return {};
  const path = sectorPath(sector);
  return {
    ...messagesFor(locale).sectors[sector].meta,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: { en: `/en${path}`, ar: `/ar${path}` },
    },
  };
}

export default async function SectorPage({ params }: PageProps) {
  const { locale, sector } = await params;
  if (!isLocale(locale) || !isSector(sector)) notFound();
  return (
    <Page>
      <SkipLink href={`#${sections.main}`}>{messagesFor(locale).shell.nav.skip}</SkipLink>
      <PageHeader locale={locale} path={sectorPath(sector)} />
      <Landmark id={sections.main}>
        <TaleStory tale={sector} />
        <ProblemsSection sector={sector} />
        <SecuritySection />
        <OtherSectors sector={sector} />
        <RequestSection />
      </Landmark>
      <PageFooter locale={locale} />
    </Page>
  );
}
