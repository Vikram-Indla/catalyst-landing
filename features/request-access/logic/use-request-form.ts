import { useState } from "react";

import { type Sender, submitAccessRequest, type SubmitResult } from "./adapter";
import {
  type AccessRequest,
  check,
  type Draft,
  emptyDraft,
  type FieldErrors,
  type FieldName,
  firstProblem,
  toRequest,
} from "./validate";

/** What became of the form: nothing yet, a field that is wrong, or the answer to the request. */
export type FormOutcome = SubmitResult | "idle" | "invalid";

/** What the form shows and does. `goTo` is where the focus belongs next. */
export interface FormState {
  readonly draft: Draft;
  readonly errors: FieldErrors;
  readonly outcome: FormOutcome;
  readonly isBusy: boolean;
  readonly sent: AccessRequest | undefined;
  readonly goTo: { readonly place: FieldName | "result" } | undefined;
  readonly change: (field: Partial<Draft>) => void;
  readonly submit: () => Promise<void>;
  readonly startAgain: () => void;
}

/** The form's state. It checks before it sends, and clears a field's message as soon as that field changes. */
export function useRequestForm(send: Sender | undefined): FormState {
  const [draft, setDraft] = useState(emptyDraft);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [outcome, setOutcome] = useState<FormOutcome>("idle");
  const [isBusy, setBusy] = useState(false);
  const [sent, setSent] = useState<AccessRequest>();
  const [goTo, setGoTo] = useState<FormState["goTo"]>();
  const change = (field: Partial<Draft>) => {
    const cleared = Object.fromEntries(Object.keys(field).map((name) => [name, undefined]));
    const left = { ...errors, ...cleared };
    setDraft({ ...draft, ...field });
    setErrors(left);
    if (firstProblem(left) === undefined) setOutcome("idle");
  };
  const deliver = async (request: AccessRequest) => {
    setBusy(true);
    const result = await submitAccessRequest(request, send);
    setBusy(false);
    setSent(result === "sent" ? request : undefined);
    setOutcome(result);
    setGoTo({ place: "result" });
  };
  const submit = async () => {
    if (isBusy) return;
    const found = check(draft);
    const request = toRequest(draft);
    setErrors(found);
    setOutcome(request === undefined ? "invalid" : "idle");
    if (request === undefined) setGoTo({ place: firstProblem(found) ?? "result" });
    else await deliver(request);
  };
  const startAgain = () => {
    setDraft(emptyDraft);
    setSent(undefined);
    setOutcome("idle");
    setGoTo({ place: "kind" });
  };
  return { draft, errors, outcome, isBusy, sent, goTo, change, submit, startAgain };
}
