import { describe, expect, it } from "vitest";

import { check, EMPTY, toRequest } from "./validate";

describe("check", () => {
  it("asks for every field on an empty form", () => {
    const errors = check(EMPTY);
    expect(errors.kind).toBe("kind");
    expect(errors.email).toBe("emailMissing");
    expect(errors.name).toBeDefined();
  });

  it("names the missing name after the kind chosen", () => {
    expect(check({ kind: "organisation", name: " ", email: "a@b.sa" }).name).toBe("nameMissingOrganisation");
    expect(check({ kind: "individual", name: "", email: "a@b.sa" }).name).toBe("nameMissingIndividual");
  });

  it("rejects a name that is too short or too long", () => {
    expect(check({ kind: "individual", name: "A", email: "a@b.sa" }).name).toBe("nameShort");
    expect(check({ kind: "individual", name: "A".repeat(121), email: "a@b.sa" }).name).toBe("nameLong");
  });

  it.each(["plain", "a@b", "a b@c.sa", "@c.sa", "a@.sa"])("rejects the email %s", (email) => {
    expect(check({ kind: "individual", name: "Sara Ali", email }).email).toBe("emailInvalid");
  });

  it("passes a complete form", () => {
    expect(check({ kind: "organisation", name: "Northwind Authority", email: "lead@northwind.gov.sa" })).toEqual({});
  });
});

describe("toRequest", () => {
  it("trims the name and the email", () => {
    expect(toRequest({ kind: "individual", name: "  Sara Ali ", email: " sara@example.sa " })).toEqual({
      kind: "individual",
      name: "Sara Ali",
      email: "sara@example.sa",
    });
  });

  it("gives nothing while the form still has a problem", () => {
    expect(toRequest({ kind: "individual", name: "Sara Ali", email: "nope" })).toBeNull();
  });
});
