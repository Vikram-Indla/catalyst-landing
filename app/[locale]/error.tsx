"use client";

import { Button, PageMessage } from "@catalyst/design-system";
import { usePathname } from "next/navigation";

import { statesAt } from "@/shared/i18n/states";

interface ErrorPageProps {
  readonly retry: () => void;
}

export default function ErrorPage({ retry }: ErrorPageProps) {
  const { states } = statesAt(usePathname());
  return (
    <PageMessage title={states.errorTitle} body={states.errorBody}>
      <Button appearance="primary" onPress={retry}>
        {states.retry}
      </Button>
    </PageMessage>
  );
}
