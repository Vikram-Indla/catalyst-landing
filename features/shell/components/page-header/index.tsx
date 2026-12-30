import { Brand, ButtonLink, LanguageLink, TopBar } from "@catalyst/design-system";
import { useMessages } from "next-intl";

import { config } from "@/server/config";
import { hubLooks, hubPath, type HubSlug, hubSlugs } from "@/shared/functions/hubs/hubs";
import { sections, site } from "@/shared/functions/site/site";
import type { Locale } from "@/shared/i18n/locale";

import { ThemeToggle } from "../theme-toggle";

interface PageHeaderProps {
  readonly locale: Locale;
  readonly hub?: HubSlug | undefined;
}

/** The top of the page: the brand, the features' own pages, the first page's sections, the language and theme, and the ways in. */
export function PageHeader({ locale, hub }: PageHeaderProps) {
  const { nav, hubs } = useMessages().shell;
  const other: Locale = locale === "en" ? "ar" : "en";
  return (
    <TopBar
      label={nav.label}
      openLabel={nav.menu}
      closeLabel={nav.close}
      menu={{
        label: nav.features,
        places: hubSlugs.map((slug) => ({
          ...hubs[slug],
          ...hubLooks[slug],
          href: `/${locale}${hubPath(slug)}`,
          isHere: slug === hub,
        })),
      }}
      links={[
        { href: `/${locale}#${sections.security}`, label: nav.security },
        { href: `/${locale}#${sections.plans}`, label: nav.plans },
        { href: `/${locale}#${sections.questions}`, label: nav.questions },
      ]}
      signIn={{ href: config.signInUrl, label: nav.signIn }}
      brand={<Brand name={site.name} href={`/${locale}`} label={nav.home} />}
      tools={
        <>
          <LanguageLink
            href={`/${other}${hub === undefined ? "" : hubPath(hub)}`}
            lang={other}
            label={nav.languageLabel}
          >
            {nav.language}
          </LanguageLink>
          <ThemeToggle toDark={nav.themeDark} toLight={nav.themeLight} />
        </>
      }
      action={
        <ButtonLink href={`#${sections.request}`} appearance="default">
          {nav.requestAccess}
        </ButtonLink>
      }
    />
  );
}
