import { describe, expect, it } from "vitest";

import { ar } from "./ar";
import { en } from "./en";
import { pricing, priceText } from "./plans";

const { plans } = pricing;

const shape = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, shape(inner)]));
  }
  return typeof value;
};

const strings = (value: unknown): string[] => {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object") return Object.values(value).flatMap(strings);
  return [];
};

describe("page content", () => {
  it("has the same keys and list lengths in Arabic and English", () => {
    expect(shape(ar)).toEqual(shape(en));
  });

  it("leaves no text empty in either language", () => {
    expect([...strings(en), ...strings(ar)].filter((text) => text.trim() === "")).toEqual([]);
  });

  it("tells one story for each of the eight modules", () => {
    expect(en.stories.map((story) => story.id)).toEqual([
      "strata", "project", "product", "release", "test", "incident", "tasks", "folio",
    ]);
    expect(en.stories[0]!.subs).toHaveLength(9);
    expect(en.stories.every((story) => story.pains.length >= 3 && story.subs.length >= 5)).toBe(true);
  });
});

describe("plans", () => {
  it("offers Basic, Pro and Enterprise, with exactly one highlighted", () => {
    expect(plans.map((plan) => plan.id)).toEqual(["basic", "pro", "enterprise"]);
    expect(plans.filter((plan) => plan.highlighted)).toHaveLength(1);
  });

  it("gives every plan a name, a summary and features in both languages", () => {
    for (const plan of plans) {
      for (const locale of ["en", "ar"] as const) {
        expect(plan.name[locale].trim()).not.toBe("");
        expect(plan.summary[locale].trim()).not.toBe("");
        expect(plan.features.every((line) => line[locale].trim() !== "")).toBe(true);
      }
      expect(plan.features.length).toBeGreaterThan(2);
    }
  });

  it("prices fixed plans with a positive amount and the currency", () => {
    for (const plan of plans) {
      if (plan.price.kind !== "amount") continue;
      expect(plan.price.amount).toBeGreaterThan(0);
      expect(priceText(plan, "en")).toContain(pricing.currency.en);
      expect(priceText(plan, "ar")).toContain(pricing.currency.ar);
    }
  });

  it("shows the pay-as-you-go label for Enterprise", () => {
    const enterprise = plans.find((plan) => plan.id === "enterprise")!;
    expect(enterprise.price.kind).toBe("custom");
    expect(priceText(enterprise, "en")).toBe("Pay as you go");
  });

  it("marks the prices as samples until that is turned off", () => {
    expect(pricing.showSampleLabel).toBe(true);
  });
});
