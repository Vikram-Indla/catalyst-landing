import {
  agencies,
  behind,
  cardAt,
  daysAt,
  reportDays,
  rowAt,
  votes,
  yesesAt,
} from "@/features/story/logic/sectors/government";
import { nth } from "@/shared/functions/list/list";

it("shows the numbers the words speak of", () => {
  expect(daysAt(0.68)).toBe(21);
  expect(reportDays[0]).toBe(21);
  expect([3.1, 3.68].map(yesesAt)).toEqual([0, votes.needed]);
  expect(Math.min(...agencies.map(({ first }) => first))).toBe(nth(agencies, behind).first);
});

it("puts the thrown cards in one table", () => {
  expect(cardAt(3, 1.68)).toEqual({ x: -2.05, y: rowAt(3), tilt: 0 });
  expect(cardAt(3, 0).tilt).not.toBe(0);
});
