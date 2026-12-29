import { priceNote, priceText } from "@/features/plans/logic/price-text";
import type { Plan } from "@/features/plans/plans";

const words = { en: "Words", ar: "كلمات" };
const fixed: Plan = {
  id: "pro",
  name: words,
  summary: words,
  price: { kind: "amount", amount: 1250 },
  features: [],
  isRecommended: false,
};
const custom: Plan = {
  ...fixed,
  price: { kind: "custom", label: { en: "Pay as you go", ar: "بحسب الاستخدام" }, note: words },
};

it("puts the currency where each language puts it", () => {
  expect(priceText(fixed, "en")).toBe("SAR 1,250");
  expect(priceText(fixed, "ar")).toBe("1,250 ر.س");
  expect(priceNote(fixed, "en")).toBe("per user, per month");
});

it("uses a plan's own words where it has no fixed price", () => {
  expect(priceText(custom, "en")).toBe("Pay as you go");
  expect(priceNote(custom, "ar")).toBe("كلمات");
});
