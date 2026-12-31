import { Brand, ButtonLink, LanguageLink, TopBar } from "@catalyst/design-system";
import { useMessages } from "next-intl";

import { hubLooks, hubPath, hubSlugs } from "@/shared/functions/hubs/hubs";
import { sectorLooks, sectorPath, sectorSlugs } from "@/shared/functions/sectors/sectors";
import { sections, signInPath, site } from "@/shared/functions/site/site";
import type { Locale } from "@/shared/i18n/locale";

import { ThemeToggle } from "../theme-toggle";

interface PageHeaderProps {
  readonly locale: Locale;
  readonly path?: string | undefined;
}

function useMenus(locale: Locale, here: string) {
  const { nav, hubs, sectors } = useMessages().shell;
  const placeOf = (path: string) => ({ href: `/${locale}${path}`, isHere: path === here });
  return [
    {
      label: nav.sectors,
      places: sectorSlugs.map((slug) => ({
        ...sectors[slug],
        ...sectorLooks[slug],
        ...placeOf(sectorPath(slug)),
      })),
    },
    {
      label: nav.features,
      places: hubSlugs.map((slug) => ({
        ...hubs[slug],
        ...hubLooks[slug],
        ...placeOf(hubPath(slug)),
      })),
    },
  ];
}

/** The top of the page: the brand, the pages of the features and the sectors, the first page's sections, the language and theme, and the ways in. `path` is the page's own, inside its language. */
export function PageHeader({ locale, path = "" }: PageHeaderProps) {
  const { nav } = useMessages().shell;
  const menus = useMenus(locale, path);
  const other: Locale = locale === "en" ? "ar" : "en";
  return (
    <TopBar
      label={nav.label}
      openLabel={nav.menu}
      closeLabel={nav.close}
      menus={menus}
      links={[
        { href: `/${locale}#${sections.security}`, label: nav.security },
        { href: `/${locale}#${sections.plans}`, label: nav.plans },
        { href: `/${locale}#${sections.questions}`, label: nav.questions },
      ]}
      signIn={{ href: signInPath, label: nav.signIn }}
      brand={<Brand name={site.name} href={`/${locale}`} label={nav.home} />}
      tools={
        <>
          <LanguageLink href={`/${other}${path}`} lang={other} label={nav.languageLabel}>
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
