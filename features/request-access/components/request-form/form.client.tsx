"use client";

import { Button, ChoiceCards, FormPanel, Outcome, Text, TextField } from "@catalyst/design-system";
import type { Ref } from "react";

import type { Messages } from "@/shared/i18n/messages";

import { type Sender, sender } from "../../logic/adapter";
import { useFormFocus } from "../../logic/use-form-focus";
import { type FormState, useRequestForm } from "../../logic/use-request-form";
import { ResultNotice } from "./result-notice";

type Words = Messages["request-access"];

interface FormProps {
  readonly words: Words;
  readonly labelledBy: string;
  readonly send?: Sender | undefined;
}

interface PartProps {
  readonly words: Words;
  readonly form: FormState;
}

type FieldProps = PartProps & { readonly fieldRef: Ref<HTMLInputElement> };

function Sent({
  words: { success },
  form: { sent, startAgain },
  resultRef,
}: PartProps & { readonly resultRef: Ref<HTMLDivElement> }) {
  return (
    <Outcome ref={resultRef} title={success.title}>
      <Text>
        {success.body} {sent?.email}
      </Text>
      <Button appearance="default" onPress={startAgain}>
        {success.again}
      </Button>
    </Outcome>
  );
}

function KindField({ words, form, fieldRef }: FieldProps) {
  const { kindLabel, kinds, errors } = words;
  const { kind } = form.errors;
  return (
    <ChoiceCards
      ref={fieldRef}
      name="kind"
      label={kindLabel}
      value={form.draft.kind}
      error={kind === undefined ? undefined : errors[kind]}
      isReadOnly={form.isBusy}
      choices={[
        { value: "organisation", icon: "office-building", ...kinds.organisation },
        { value: "individual", icon: "person", ...kinds.individual },
      ]}
      onChoose={(value) => {
        form.change({ kind: value });
      }}
    />
  );
}

function NameField({ words, form, fieldRef }: FieldProps) {
  const { fields, errors } = words;
  const { name } = form.errors;
  const isIndividual = form.draft.kind === "individual";
  return (
    <TextField
      ref={fieldRef}
      name="name"
      type="text"
      autoComplete={isIndividual ? "name" : "organization"}
      {...(isIndividual ? fields.individualName : fields.organisationName)}
      value={form.draft.name}
      error={name === undefined ? undefined : errors[name]}
      isReadOnly={form.isBusy}
      onChange={(value) => {
        form.change({ name: value });
      }}
    />
  );
}

function EmailField({ words, form, fieldRef }: FieldProps) {
  const { fields, errors } = words;
  const { email } = form.errors;
  return (
    <TextField
      ref={fieldRef}
      name="email"
      type="email"
      autoComplete="email"
      {...(form.draft.kind === "individual" ? fields.individualEmail : fields.organisationEmail)}
      value={form.draft.email}
      error={email === undefined ? undefined : errors[email]}
      isReadOnly={form.isBusy}
      onChange={(value) => {
        form.change({ email: value });
      }}
    />
  );
}

/** The form itself: who is asking, their name and their email. `send` is the adapter's own unless a test gives one. */
export function Form({ words, labelledBy, send = sender }: FormProps) {
  const form = useRequestForm(send);
  const { kind, name, email, result } = useFormFocus(form);
  if (form.sent !== undefined) return <Sent words={words} form={form} resultRef={result} />;
  return (
    <FormPanel
      labelledBy={labelledBy}
      isBusy={form.isBusy}
      onSubmit={() => {
        void form.submit();
      }}
    >
      <KindField words={words} form={form} fieldRef={kind} />
      <NameField words={words} form={form} fieldRef={name} />
      <EmailField words={words} form={form} fieldRef={email} />
      <ResultNotice words={words} ref={result} outcome={form.outcome} />
      <Button type="submit" appearance="primary" isFull isBusy={form.isBusy}>
        {form.isBusy ? words.sending : words.submit}
      </Button>
      <Text size="medium" tone="subtle">
        {`* ${words.required}. ${words.consent}`}
      </Text>
    </FormPanel>
  );
}
