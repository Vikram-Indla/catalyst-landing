import { ButtonLink, PageMessage } from "@catalyst/design-system";
import { useLocale, useMessages } from "next-intl";

export default function NotFound() {
  const { states } = useMessages();
  return (
    <PageMessage title={states.missingTitle} body={states.missingBody}>
      <ButtonLink href={`/${useLocale()}`} appearance="primary">
        {states.home}
      </ButtonLink>
    </PageMessage>
  );
}
