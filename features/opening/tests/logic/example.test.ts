import { cards, example } from "@/features/opening/logic/example";
import { days, targetDays } from "@/features/story/logic/result";
import { messagesFor } from "@/shared/i18n/messages";

const { screen } = messagesFor("en").opening;

it("tells the same story as the scene below it", () => {
  expect(days[0]).toBe(example.first);
  expect(days).toContain(example.latest);
  expect(example.target).toBe(targetDays);
});

it("fills each bar, and the measure's bar by how far it has come", () => {
  for (const { bar } of cards)
    expect(bar.reduce((sum, { share }) => sum + share, 0)).toBeCloseTo(1);
  const { first, latest, target } = example;
  expect(cards[2]?.bar[0]?.share).toBeCloseTo((first - latest) / (first - target));
});

it("has words for every card, in both languages", () => {
  expect(screen.cards).toHaveLength(cards.length);
  expect(messagesFor("ar").opening.screen.cards).toHaveLength(cards.length);
  expect(screen.cards[2]?.beside).toBe(`Actual ${example.latest}`);
});
