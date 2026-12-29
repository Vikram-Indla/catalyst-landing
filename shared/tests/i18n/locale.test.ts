import { directionOf, isLocale } from "@/shared/i18n/locale";

it("reads Arabic from right to left", () => {
  expect(directionOf("ar")).toBe("rtl");
  expect(directionOf("en")).toBe("ltr");
});

it("knows the languages that ship", () => {
  expect(isLocale("ar")).toBe(true);
  expect(isLocale("fr")).toBe(false);
  expect(isLocale(undefined)).toBe(false);
});
