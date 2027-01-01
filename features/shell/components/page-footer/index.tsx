import { Brand, PageFoot } from "@catalyst/design-system";
import { useMessages, useTranslations } from "next-intl";

import { figuresIn } from "@/shared/functions/figures/figures";
import { hubPath, hubSlugs } from "@/shared/functions/hubs/hubs";
import { sections, signInPath, site } from "@/shared/functions/site/site";
import type { Locale } from "@/shared/i18n/locale";

interface PageFooterProps {
  readonly locale: Locale;
}

/** The foot of the page: the product in one line, the features' pages, the first page's sections again, and the ways in. */
export function PageFooter({ locale }: PageFooterProps) {
  const { nav, footer, hubs } = useMessages().shell;
  const t = useTranslations("shell.footer");
  return (
    <PageFoot
      brand={<Brand name={site.name} href={`/${locale}`} label={nav.home} />}
      tagline={footer.tagline}
      groups={[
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
      rights={t("rights", { year: figuresIn(locale, String(site.year)) })}
      top={{ href: `#${sections.top}`, label: footer.top }}
    />
  );
}
