import { Brand, PageFoot } from "@catalyst/design-system";
import { useMessages, useTranslations } from "next-intl";

import { hubPath, hubSlugs } from "@/shared/functions/hubs/hubs";
import { sectorPath, sectorSlugs } from "@/shared/functions/sectors/sectors";
import { sections, signInPath, site } from "@/shared/functions/site/site";
import type { Locale } from "@/shared/i18n/locale";

interface PageFooterProps {
  readonly locale: Locale;
}

/** The foot of the page: the product in one line, the pages of the sectors and the features, the first page's sections again, and the ways in. */
export function PageFooter({ locale }: PageFooterProps) {
  const { nav, footer, hubs, sectors } = useMessages().shell;
  const t = useTranslations("shell.footer");
  return (
    <PageFoot
      brand={<Brand name={site.name} href={`/${locale}`} label={nav.home} />}
      tagline={footer.tagline}
      groups={[
        {
          title: nav.sectors,
          links: sectorSlugs.map((slug) => ({
            href: `/${locale}${sectorPath(slug)}`,
            label: sectors[slug].name,
          })),
        },
        {
          title: nav.features,
          links: hubSlugs.map((slug) => ({
            href: `/${locale}${hubPath(slug)}`,
            label: hubs[slug].name,
          })),
        },
        {
          title: footer.product,
          links: [
            { href: `/${locale}#${sections.more}`, label: nav.more },
            { href: `/${locale}#${sections.security}`, label: nav.security },
            { href: `/${locale}#${sections.plans}`, label: nav.plans },
          ],
        },
        {
          title: footer.company,
          links: [
            { href: `#${sections.request}`, label: nav.requestAccess },
            { href: signInPath, label: nav.signIn, isAway: true },
            { href: `/${locale}#${sections.questions}`, label: nav.questions },
          ],
        },
      ]}
      rights={t("rights", { year: String(site.year) })}
      top={{ href: `#${sections.top}`, label: footer.top }}
    />
  );
}
