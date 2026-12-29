import "@catalyst/design-system/styles.css";

import { Document } from "@catalyst/design-system";
import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import type { ReactNode } from "react";

import { config } from "@/server/config";
import { fontClassName } from "@/shared/fonts";
import { directionOf, locales } from "@/shared/i18n/locale";
import { messagesFor } from "@/shared/i18n/messages";

interface LayoutProps {
  readonly children: ReactNode;
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { meta } = messagesFor(locale).shell;
  return {
    metadataBase: new URL(config.siteUrl),
    title: meta.title,
    description: meta.description,
    alternates: { canonical: `/${locale}`, languages: { en: "/en", ar: "/ar" } },
    robots: { index: false, follow: false },
  };
}

export default async function LocaleLayout({ children }: LayoutProps) {
  const locale = await getLocale();
  return (
    <Document lang={locale} dir={directionOf(locale)} fontClassName={fontClassName}>
      {children}
    </Document>
  );
}
