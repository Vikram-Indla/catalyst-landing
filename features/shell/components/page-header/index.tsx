import { Brand, ButtonLink, LanguageLink, TopBar } from "@catalyst/design-system";
import { useMessages } from "next-intl";

import { config } from "@/server/config";
import { sections, site } from "@/shared/functions/site/site";
import type { Locale } from "@/shared/i18n/locale";

import { ThemeToggle } from "../theme-toggle";

interface PageHeaderProps {
  readonly locale: Locale;
}

/** The top of the page: the brand, its sections, the language and theme, and the ways in. */
export function PageHeader({ locale }: PageHeaderProps) {
  const { nav } = useMessages().shell;
  const other: Locale = locale === "en" ? "ar" : "en";
  return (
    <TopBar
      label={nav.label}
      openLabel={nav.menu}
      closeLabel={nav.close}
      links={[
        { href: `#${sections.story}`, label: nav.story },
        { href: `#${sections.security}`, label: nav.security },
        { href: `#${sections.plans}`, label: nav.plans },
        { href: `#${sections.questions}`, label: nav.questions },
      ]}
      signIn={{ href: config.signInUrl, label: nav.signIn }}
      brand={<Brand name={site.name} href={`/${locale}`} label={nav.home} />}
      tools={
        <>
          <LanguageLink href={`/${other}`} lang={other} label={nav.languageLabel}>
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
