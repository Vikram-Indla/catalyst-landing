import type { Metadata, Viewport } from "next";
import { Noto_Sans_Arabic } from "next/font/google";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { contentFor } from "@/content";
import { directionOf, isLocale, locales, site } from "@/content/site";

import "@/styles/catalyst-tokens.css";
import "../globals.css";

/* The same faces Catalyst-One uses, under the names its tokens expect. */
const sans = localFont({
  src: [{ path: "../../fonts/AtlassianSans.v3.ttf", weight: "100 900", style: "normal" }],
  variable: "--c1-font-family-sans",
  display: "swap",
});
const mono = localFont({
  src: [{ path: "../../fonts/AtlassianMono.v2.ttf", weight: "100 800", style: "normal" }],
  variable: "--c1-font-family-mono",
  display: "swap",
  preload: false,
});
const arabic = Noto_Sans_Arabic({ subsets: ["arabic"], variable: "--c1-font-family-arabic", display: "swap", preload: false });

/** Sets the saved or system theme before the first paint, so the page never flashes the wrong one. */
const themeScript = `try{var t=localStorage.getItem("catalyst-theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}`;

interface LocaleParams {
  readonly params: Promise<{ locale: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { meta } = contentFor(locale);
  return {
    metadataBase: new URL(site.siteUrl),
    title: meta.title,
    description: meta.description,
    alternates: { canonical: `/${locale}`, languages: { en: "/en", ar: "/ar" } },
    robots: { index: false, follow: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#18191a",
  width: "device-width",
  initialScale: 1,
};

export default async function LocaleLayout({ children, params }: LocaleParams & { readonly children: ReactNode }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html
      lang={locale}
      dir={directionOf(locale)}
      className={`${sans.variable} ${mono.variable} ${arabic.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
