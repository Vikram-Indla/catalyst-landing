/** Who asks for access. */
export type RequesterKind = "organisation" | "individual";

/** What the visitor has typed so far. */
export interface Draft {
  readonly kind: RequesterKind | undefined;
  readonly name: string;
  readonly email: string;
}

/** A draft that passed every check, trimmed and ready to send. */
export interface AccessRequest {
  readonly kind: RequesterKind;
  readonly name: string;
  readonly email: string;
}

const fields = ["kind", "name", "email"] as const;

/** One field of the form. */
export type FieldName = (typeof fields)[number];

/** The key of a message about a field, in `messages/<language>/request-access.json`. */
export type ErrorKey =
  | "kind"
  | "nameMissingOrganisation"
  | "nameMissingIndividual"
  | "nameShort"
  | "nameLong"
  | "emailMissing"
  | "emailInvalid";

/** The first problem with each field; a field without one is right. */
export type FieldErrors = Readonly<Partial<Record<FieldName, ErrorKey | undefined>>>;

/** A form nobody has filled in. */
export const emptyDraft: Draft = { kind: undefined, name: "", email: "" };

const nameLength = { shortest: 2, longest: 120 } as const;
const longestEmail = 254;
const emailShape = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

function nameError(kind: Draft["kind"], name: string): ErrorKey | undefined {
  const length = Array.from(name).length;
  if (length === 0)
    return kind === "individual" ? "nameMissingIndividual" : "nameMissingOrganisation";
  if (length < nameLength.shortest) return "nameShort";
  return length > nameLength.longest ? "nameLong" : undefined;
}

function emailError(email: string): ErrorKey | undefined {
  if (email === "") return "emailMissing";
  return email.length > longestEmail || !emailShape.test(email) ? "emailInvalid" : undefined;
}

/** What is wrong with a draft, field by field. */
export function check({ kind, name, email }: Draft): FieldErrors {
  return {
    kind: kind === undefined ? "kind" : undefined,
    name: nameError(kind, name.trim()),
    email: emailError(email.trim()),
  };
}

/** The first field with a problem, or nothing when the draft is good. */
export function firstProblem(errors: FieldErrors): FieldName | undefined {
  return fields.find((field) => errors[field] !== undefined);
}

/** The request to send, or nothing while the draft still has a problem. */
export function toRequest(draft: Draft): AccessRequest | undefined {
  if (draft.kind === undefined || firstProblem(check(draft)) !== undefined) return undefined;
  return { kind: draft.kind, name: draft.name.trim(), email: draft.email.trim() };
}
