import { figuresIn } from "@/shared/functions/figures/figures";

it("writes figures and their signs in the digits of the language", () => {
  expect(figuresIn("ar", "1,250.5%")).toBe("١٬٢٥٠٫٥٪");
  expect(figuresIn("ar", "في 02:14، الخطوة 4. الفعلي (%)")).toBe("في ٠٢:١٤، الخطوة ٤. الفعلي (٪)");
  expect(figuresIn("en", "1,250.5%")).toBe("1,250.5%");
});

it("leaves names in Latin letters as they are", () => {
  const names = "requests-v3.xlsx و Resource 360 و 5G";
  expect(figuresIn("ar", names)).toBe(names);
});
