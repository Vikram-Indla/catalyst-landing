import { PageMessage } from "@catalyst/design-system";
import { useMessages } from "next-intl";

export default function Loading() {
  return <PageMessage title={useMessages().states.loading} isBusy />;
}
