import { Brand, PageFoot } from "@catalyst/design-system";
import { useMessages, useTranslations } from "next-intl";

import { config } from "@/server/config";
import { sections, site } from "@/shared/functions/site/site";
import type { Locale } from "@/shared/i18n/locale";

interface PageFooterProps {
  readonly locale: Locale;
}

/** The foot of the page: the product in one line, the page's sections again, and the ways in. */
export function PageFooter({ locale }: PageFooterProps) {
  const { nav, footer } = useMessages().shell;
  const t = useTranslations("shell.footer");
  return (
    <PageFoot
      brand={<Brand name={site.name} href={`/${locale}`} label={nav.home} />}
      tagline={footer.tagline}
      groups={[
        {
          title: footer.product,
          links: [
            { href: `#${sections.story}`, label: nav.story },
            { href: `#${sections.more}`, label: nav.more },
            { href: `#${sections.security}`, label: nav.security },
            { href: `#${sections.plans}`, label: nav.plans },
          ],
        },
        {
          title: footer.company,
          links: [
            { href: `#${sections.request}`, label: nav.requestAccess },
            { href: config.signInUrl, label: nav.signIn },
            { href: `#${sections.questions}`, label: nav.questions },
          ],
        },
      ]}
      rights={t("rights", { year: String(site.year) })}
      top={{ href: `#${sections.top}`, label: footer.top }}
    />
  );
}
