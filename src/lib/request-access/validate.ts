export type RequesterKind = "organisation" | "individual";

/** What the visitor has typed so far. */
export interface Draft {
  readonly kind: RequesterKind | "";
  readonly name: string;
  readonly email: string;
}

/** A draft that passed every check, trimmed and ready to send. */
export interface AccessRequest {
  readonly kind: RequesterKind;
  readonly name: string;
  readonly email: string;
}

export type FieldName = "kind" | "name" | "email";

export type ErrorKey =
  | "kind"
  | "nameMissingOrganisation"
  | "nameMissingIndividual"
  | "nameShort"
  | "nameLong"
  | "emailMissing"
  | "emailInvalid";

export type FieldErrors = Partial<Record<FieldName, ErrorKey>>;

export const EMPTY: Draft = { kind: "", name: "", email: "" };
export const FIELD_ORDER: readonly FieldName[] = ["kind", "name", "email"];
export const NAME_MIN = 2;
export const NAME_MAX = 120;

/** One address: something before the @, a domain with a dot, no spaces. Deliberately simple; the server decides. */
const EMAIL = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

const nameError = (kind: Draft["kind"], name: string): ErrorKey | undefined => {
  if (name.length === 0) return kind === "individual" ? "nameMissingIndividual" : "nameMissingOrganisation";
  if ([...name].length < NAME_MIN) return "nameShort";
  if ([...name].length > NAME_MAX) return "nameLong";
  return undefined;
};

const emailError = (email: string): ErrorKey | undefined => {
  if (email.length === 0) return "emailMissing";
  if (email.length > 254 || !EMAIL.test(email)) return "emailInvalid";
  return undefined;
};

/** The first problem with each field, by field; empty when the draft is good. */
export function check(draft: Draft): FieldErrors {
  const errors: FieldErrors = {};
  if (draft.kind === "") errors.kind = "kind";
  const name = nameError(draft.kind, draft.name.trim());
  if (name) errors.name = name;
  const email = emailError(draft.email.trim());
  if (email) errors.email = email;
  return errors;
}

/** The request to send, or `null` while the draft still has a problem. */
export function toRequest(draft: Draft): AccessRequest | null {
  if (draft.kind === "" || Object.keys(check(draft)).length > 0) return null;
  return { kind: draft.kind, name: draft.name.trim(), email: draft.email.trim() };
}
