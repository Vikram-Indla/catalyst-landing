import { strataTime } from "@/features/story/logic/steps";
import {
  cards,
  cardSpot,
  countOf,
  goalAt,
  goalCard,
  goalShare,
  healths,
  isTroubled,
  linkedAt,
  linkPoint,
  links,
  placedAt,
  singledOutAt,
  turnedAt,
} from "@/features/story/logic/strategy";
import { messagesFor } from "@/shared/i18n/messages";

const placed = strataTime.restOf(1);

it("has the words of every card", () => {
  expect(messagesFor("en").story.scene.cards).toHaveLength(cards.length);
});

it("counts two off track, three at risk and three on track once they are in place", () => {
  expect(healths.map((health) => Math.round(countOf(health, placed)))).toEqual([2, 3, 3]);
  expect(countOf("off", strataTime.restOf(0))).toBe(0);
  cards.forEach((_, n) => {
    expect(placedAt(n, placed)).toBe(1);
  });
});

it("gives every card a place of its own", () => {
  const spots = cards.map((_, n) => cardSpot(n)).map(({ x, y }) => `${x}|${y}`);
  expect(new Set(spots).size).toBe(cards.length);
});

it("draws every line from the card above to the card below it", () => {
  links.forEach(([from, to], n) => {
    expect(linkedAt(n, placed)).toBe(1);
    expect(linkPoint(n, 0).x).toBeCloseTo(cardSpot(from).x);
    expect(linkPoint(n, 1).x).toBeCloseTo(cardSpot(to).x);
    expect(linkPoint(n, 0).y).toBeGreaterThan(linkPoint(n, 1).y);
  });
});

it("singles out the goal, its theme and its key result", () => {
  expect(cards.flatMap(({ kind }, n) => (isTroubled(n) ? [kind] : []))).toEqual([
    "theme",
    "okr",
    "keyResult",
  ]);
  expect([singledOutAt(placed), singledOutAt(strataTime.restOf(2))]).toEqual([0, 1]);
});

it("grows the goal out of its card", () => {
  const from = cardSpot(goalCard);
  expect(goalAt(1.7)).toEqual({ ...from, size: goalShare * from.size });
  expect(goalAt(2.4).x).toBeCloseTo(0);
  expect([turnedAt(1.7), turnedAt(2.2)]).toEqual([0, 1]);
});
