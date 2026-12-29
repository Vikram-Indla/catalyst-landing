import {
  check,
  emptyDraft,
  firstProblem,
  toRequest,
} from "@/features/request-access/logic/validate";

const good = {
  kind: "organisation",
  name: "Northwind Authority",
  email: "a@northwind.sa",
} as const;

it("asks for every field of an empty form, in order", () => {
  expect(check(emptyDraft)).toEqual({
    kind: "kind",
    name: "nameMissingOrganisation",
    email: "emailMissing",
  });
  expect(firstProblem(check(emptyDraft))).toBe("kind");
});

it("asks for the name that belongs to who is asking", () => {
  expect(check({ ...good, kind: "individual", name: " " }).name).toBe("nameMissingIndividual");
});

it("counts letters, not bytes, in a name", () => {
  expect(check({ ...good, name: "A" }).name).toBe("nameShort");
  expect(check({ ...good, name: "س".repeat(120) }).name).toBeUndefined();
  expect(check({ ...good, name: "س".repeat(121) }).name).toBe("nameLong");
});

it.each(["plain", "a@b", "a b@c.sa", "@c.sa", "a@.sa", `${"a".repeat(250)}@b.sa`])(
  "refuses the address %s",
  (email) => {
    expect(check({ ...good, email }).email).toBe("emailInvalid");
  },
);

it("makes a trimmed request of a good draft only", () => {
  expect(toRequest({ ...good, name: "  Northwind Authority ", email: " a@northwind.sa " })).toEqual(
    good,
  );
  expect(toRequest({ ...good, email: "nope" })).toBeUndefined();
  expect(toRequest({ ...good, kind: undefined })).toBeUndefined();
});
