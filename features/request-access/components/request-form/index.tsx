import { useMessages } from "next-intl";

import { Form } from "./form.client";

interface RequestFormProps {
  readonly labelledBy: string;
}

/** The form that asks for access. Until it is connected it says plainly that nothing was sent. */
export function RequestForm({ labelledBy }: RequestFormProps) {
  const { "request-access": words } = useMessages();
  return <Form words={words} labelledBy={labelledBy} />;
}
