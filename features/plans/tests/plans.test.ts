import { pricing } from "@/features/plans/plans";
import { locales } from "@/shared/i18n/locale";

it("offers three plans and recommends one", () => {
  expect(pricing.plans.map((plan) => plan.id)).toEqual(["basic", "pro", "enterprise"]);
  expect(pricing.plans.filter((plan) => plan.isRecommended)).toHaveLength(1);
});

it("says every line of every plan in both languages", () => {
  for (const { name, summary, features } of pricing.plans) {
    expect(features.length).toBeGreaterThan(2);
    for (const line of [name, summary, ...features])
      for (const locale of locales) expect(line[locale].trim()).not.toBe("");
  }
});
