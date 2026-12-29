import { notFound } from "next/navigation";

import { Beats } from "@/components/film/beats";
import { Film } from "@/components/film/film";
import { Coverage } from "@/components/sections/coverage";
import { Faq } from "@/components/sections/faq";
import { Flow } from "@/components/sections/flow";
import { Plans } from "@/components/sections/plans";
import { Request } from "@/components/sections/request";
import { Security } from "@/components/sections/security";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { contentFor } from "@/content";
import { directionOf, isLocale } from "@/content/site";

export default async function LandingPage({ params }: { readonly params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const content = contentFor(locale);
  return (
    <>
      <a href="#main" className="skip">
        {content.nav.skip}
      </a>
      <Header locale={locale} nav={content.nav} />
      <main id="main">
        <Film rtl={directionOf(locale) === "rtl"} label={content.stage.label}>
          <Beats content={content} />
        </Film>
        <Flow flow={content.flow} />
        <Coverage coverage={content.coverage} />
        <Security security={content.security} />
        <Plans content={content} locale={locale} />
        <Faq faq={content.faq} />
        <Request content={content} />
      </main>
      <Footer content={content} locale={locale} />
    </>
  );
}
