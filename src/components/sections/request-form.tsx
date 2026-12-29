"use client";

import { type FormEvent, useEffect, useId, useRef, useState } from "react";

import type { Content } from "@/content";
import { type Sender, type SubmitResult, submitAccessRequest } from "@/lib/request-access/adapter";
import {
  check,
  type Draft,
  EMPTY,
  FIELD_ORDER,
  type FieldErrors,
  type FieldName,
  type RequesterKind,
  toRequest,
} from "@/lib/request-access/validate";

import { AlertIcon, BuildingIcon, CheckIcon, PersonIcon } from "../site/marks";
import styles from "./sections.module.css";

type Words = Content["request"];
type Outcome = SubmitResult["status"] | "idle";

interface RequestFormProps {
  readonly words: Words;
  /** The delivery function. Left out, the form uses the adapter's own (not connected yet). Tests pass one in. */
  readonly sender?: Sender | null;
}

const KINDS: readonly { kind: RequesterKind; Icon: typeof BuildingIcon }[] = [
  { kind: "organisation", Icon: BuildingIcon },
  { kind: "individual", Icon: PersonIcon },
];

const fill = (text: string, values: Record<string, string>) =>
  text.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");

/**
 * The request access form: who is asking (an organisation or one person), their name and their email. It checks the
 * fields before sending, says one clear thing per problem, and moves focus to the first one. What happens on send is
 * the adapter's business; until the adapter is connected the form says plainly that nothing was sent.
 */
export function RequestForm({ words, sender }: RequestFormProps) {
  const id = useId();
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [outcome, setOutcome] = useState<Outcome>("idle");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState<{ name: string; email: string } | null>(null);
  const [focusOn, setFocusOn] = useState<{ target: FieldName | "result"; n: number } | null>(null);
  const kindRef = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!focusOn) return;
    const target = { kind: kindRef, name: nameRef, email: emailRef, result: resultRef }[focusOn.target];
    target.current?.focus();
  }, [focusOn]);
  const focus = (target: FieldName | "result") => setFocusOn((last) => ({ target, n: (last?.n ?? 0) + 1 }));

  const set = (change: Partial<Draft>) => {
    setDraft((current) => ({ ...current, ...change }));
    setErrors((current) => {
      const next = { ...current };
      (Object.keys(change) as FieldName[]).forEach((field) => delete next[field]);
      return next;
    });
    if (outcome !== "idle") setOutcome("idle");
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (busy) return;
    const found = check(draft);
    const request = toRequest(draft);
    if (!request) {
      setErrors(found);
      setOutcome("idle");
      const first = FIELD_ORDER.find((field) => found[field]);
      if (first) focus(first);
      return;
    }
    setErrors({});
    setBusy(true);
    const result = sender === undefined ? await submitAccessRequest(request) : await submitAccessRequest(request, sender);
    setBusy(false);
    setOutcome(result.status);
    if (result.status === "sent") setSent({ name: request.name, email: request.email });
    focus("result");
  };

  const startAgain = () => {
    setDraft(EMPTY);
    setSent(null);
    setOutcome("idle");
    focus("kind");
  };

  if (sent) {
    return (
      <div className={styles.formCard}>
        <div ref={resultRef} tabIndex={-1} role="status" className={styles.done}>
          <span className={styles.doneMark}>
            <CheckIcon width={22} height={22} />
          </span>
          <h3>{words.success.title}</h3>
          <p>{fill(words.success.body, sent)}</p>
          <button type="button" className="btn" data-look="quiet" onClick={startAgain}>
            {words.success.again}
          </button>
        </div>
      </div>
    );
  }

  const individual = draft.kind === "individual";
  const nameWords = individual ? words.fields.individualName : words.fields.organisationName;
  const emailWords = individual ? words.fields.individualEmail : words.fields.organisationEmail;
  const errorText = (field: FieldName) => (errors[field] ? words.errors[errors[field]] : undefined);
  const hasErrors = Object.keys(errors).length > 0;

  const field = (name: "name" | "email", label: string, placeholder: string, type: string, autoComplete: string) => {
    const error = errorText(name);
    return (
      <div className={styles.field}>
        <label htmlFor={`${id}-${name}`}>
          {label}
          <span className={styles.required} aria-hidden>
            *
          </span>
        </label>
        <input
          ref={name === "name" ? nameRef : emailRef}
          id={`${id}-${name}`}
          name={name}
          type={type}
          inputMode={type === "email" ? "email" : undefined}
          autoComplete={autoComplete}
          dir={type === "email" ? "ltr" : undefined}
          placeholder={placeholder}
          value={draft[name]}
          readOnly={busy}
          required
          aria-required="true"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-${name}-error` : undefined}
          onChange={(event) => set({ [name]: event.target.value })}
        />
        {error ? (
          <p id={`${id}-${name}-error`} className={styles.error}>
            <AlertIcon width={16} height={16} />
            {error}
          </p>
        ) : null}
      </div>
    );
  };

  const kindError = errorText("kind");
  return (
    <form className={styles.formCard} noValidate onSubmit={onSubmit} aria-labelledby="request-title" aria-busy={busy || undefined}>
      <fieldset className={styles.kinds} aria-describedby={kindError ? `${id}-kind-error` : undefined}>
        <legend>
          {words.kindLabel}
          <span className={styles.required} aria-hidden>
            *
          </span>
        </legend>
        <div className={styles.kindGrid}>
          {KINDS.map(({ kind, Icon }, i) => (
            <label key={kind} className={styles.kind} data-checked={draft.kind === kind}>
              <input
                ref={i === 0 ? kindRef : undefined}
                type="radio"
                name="kind"
                value={kind}
                checked={draft.kind === kind}
                disabled={busy}
                required
                onChange={() => set({ kind })}
              />
              <Icon />
              <span>
                <strong>{words.kinds[kind].name}</strong>
                <small>{words.kinds[kind].hint}</small>
              </span>
            </label>
          ))}
        </div>
        {kindError ? (
          <p id={`${id}-kind-error`} className={styles.error}>
            <AlertIcon width={16} height={16} />
            {kindError}
          </p>
        ) : null}
      </fieldset>

      {field("name", nameWords.label, nameWords.placeholder, "text", individual ? "name" : "organization")}
      {field("email", emailWords.label, emailWords.placeholder, "email", "email")}

      <div ref={resultRef} tabIndex={-1} className={styles.result}>
        {hasErrors ? (
          <p role="alert" className={styles.notice} data-tone="danger">
            <AlertIcon />
            <span>{words.errors.summary}</span>
          </p>
        ) : outcome === "failed" ? (
          <p role="alert" className={styles.notice} data-tone="danger">
            <AlertIcon />
            <span>
              <strong>{words.failed.title}</strong>
              {words.failed.body}
            </span>
          </p>
        ) : outcome === "not-connected" ? (
          <p role="status" className={styles.notice} data-tone="warn">
            <AlertIcon />
            <span>
              <strong>{words.notConnected.title}</strong>
              {words.notConnected.body}
            </span>
          </p>
        ) : null}
      </div>

      <button type="submit" className="btn" data-look="primary" data-wide aria-disabled={busy || undefined}>
        {busy ? words.sending : words.submit}
      </button>
      <p className={styles.consent}>
        <span aria-hidden>* </span>
        {words.required}. {words.consent}
      </p>
    </form>
  );
}
