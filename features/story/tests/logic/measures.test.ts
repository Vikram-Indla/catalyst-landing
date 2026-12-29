import {
  countOf,
  goalAt,
  goalShare,
  healths,
  measures,
  measureSpot,
  placedAt,
  turnedAt,
} from "@/features/story/logic/measures";
import { restOf } from "@/features/story/logic/steps";
import { messagesFor } from "@/shared/i18n/messages";

const placed = restOf(1);

it("has one measure for each area of STRATA", () => {
  const { opening, story } = messagesFor("en");
  expect(measures).toHaveLength(opening.screen.areas.length);
  expect(story.scene.measures).toHaveLength(measures.length);
});

it("counts two off track, two late, two at risk and three on track once they are in place", () => {
  expect(healths.map((health) => Math.round(countOf(health, placed)))).toEqual([2, 2, 2, 3]);
  expect(countOf("off", restOf(0))).toBe(0);
  measures.forEach((_, n) => {
    expect(placedAt(n, placed)).toBe(1);
  });
});

it.each([true, false])("gives every measure a place of its own (narrow: %s)", (isNarrow) => {
  const spots = measures.map((_, n) => measureSpot(n, isNarrow)).map(({ x, y }) => `${x}|${y}`);
  expect(new Set(spots).size).toBe(measures.length);
});

it("grows the goal out of the first measure", () => {
  const from = measureSpot(0, false);
  expect(goalAt(1.7, false)).toEqual({ ...from, size: goalShare * from.size });
  expect(goalAt(2.2, false).x).toBeCloseTo(0);
  expect([turnedAt(1.7), turnedAt(2)]).toEqual([0, 1]);
});
