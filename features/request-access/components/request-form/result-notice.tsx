import { Notice } from "@catalyst/design-system";
import type { Ref } from "react";

import type { Messages } from "@/shared/i18n/messages";

import type { FormOutcome } from "../../logic/use-request-form";

interface ResultNoticeProps {
  readonly words: Messages["request-access"];
  readonly ref: Ref<HTMLDivElement>;
  readonly outcome: FormOutcome;
}

/** What stands right above the button when the form was not sent: which fields to look at, or why it could not go. */
export function ResultNotice({ words, ref, outcome }: ResultNoticeProps) {
  const { errors, failed, notConnected } = words;
  if (outcome === "invalid") return <Notice tone="danger">{errors.summary}</Notice>;
  if (outcome === "failed")
    return (
      <Notice ref={ref} tone="danger" title={failed.title}>
        {failed.body}
      </Notice>
    );
  if (outcome === "not-connected")
    return (
      <Notice ref={ref} tone="warning" title={notConnected.title}>
        {notConnected.body}
      </Notice>
    );
  return null;
}
