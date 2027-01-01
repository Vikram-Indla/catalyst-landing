import { messagesFor } from "@/shared/i18n/messages";

function shapeOf(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shapeOf);
  if (typeof value !== "object" || value === null) return typeof value;
  return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, shapeOf(inner)]));
}

function textsOf(value: unknown): readonly string[] {
  if (typeof value === "string") return [value];
  return typeof value === "object" && value !== null ? Object.values(value).flatMap(textsOf) : [];
}

const [en, ar] = [messagesFor("en"), messagesFor("ar")];

it("has the same words to say in both languages", () => {
  expect(shapeOf(ar)).toEqual(shapeOf(en));
  for (const text of [...textsOf(en), ...textsOf(ar)]) expect(text.trim()).not.toBe("");
});

it("keeps every placeholder of a sentence in both languages", () => {
  const places = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();
  const arabic = textsOf(ar);
  textsOf(en).forEach((text, index) => {
    expect(places(arabic[index] ?? "")).toEqual(places(text));
  });
});

it("opens the product screen on a page that its own menu names", () => {
  for (const { opening } of [en, ar])
    expect(opening.screen.areas[0]?.pages).toContain(opening.screen.current);
});

it("writes every figure in Arabic digits, apart from those inside a Latin name", () => {
  for (const text of textsOf(ar))
    expect(text.replace(/\d+[A-Za-z]+|[A-Za-z][\w.+-]*(?: \d+)?/g, "")).not.toMatch(/[0-9%]/);
});
