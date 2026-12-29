"use client";

import "@catalyst/design-system/styles.css";

import { Button, Document, PageMessage } from "@catalyst/design-system";
import { usePathname } from "next/navigation";

import { directionOf } from "@/shared/i18n/locale";
import { statesAt } from "@/shared/i18n/states";

interface GlobalErrorProps {
  readonly retry: () => void;
}

export default function GlobalError({ retry }: GlobalErrorProps) {
  const { locale, states } = statesAt(usePathname());
  return (
    <Document lang={locale} dir={directionOf(locale)}>
      <PageMessage title={states.errorTitle} body={states.errorBody}>
        <Button appearance="primary" onPress={retry}>
          {states.retry}
        </Button>
      </PageMessage>
    </Document>
  );
}
