import { cards, example } from "@/features/opening/logic/example";
import { days, targetDays } from "@/features/story/logic/result";
import { messagesFor } from "@/shared/i18n/messages";

it("tells the same story as the scene below it", () => {
  expect(days[0]).toBe(example.first);
  expect(days).toContain(example.latest);
  expect(example.target).toBe(targetDays);
});

it("hangs every card from one in the row above, and opens on a card it has", () => {
  const rows = new Map(cards.map(({ id, row }) => [id, row]));
  for (const { under, row } of cards)
    expect(under === undefined ? 0 : rows.get(under)).toBe(row - 1);
  expect(rows.has(example.start)).toBe(true);
});

it.each(["en", "ar"] as const)(
  "has words and an icon for every card and its work (%s)",
  (locale) => {
    const words = messagesFor(locale).opening.screen.cards;
    expect(words.map(({ links }) => links.length)).toEqual(cards.map(({ icons }) => icons.length));
  },
);
