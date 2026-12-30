import {
  bandOf,
  gatheredAt,
  overallAt,
  overallOf,
  perspectives,
  ringAt,
  scoreAt,
  sectorOf,
  snapshots,
} from "@/features/story/logic/scorecard";
import { strataTime } from "@/features/story/logic/steps";
import { messagesFor } from "@/shared/i18n/messages";

const { perspectives: names, periods } = messagesFor("en").story.scene;

it("has weights that make 100 and fill the ring", () => {
  expect(names).toHaveLength(perspectives.length);
  expect(perspectives.reduce((sum, { weight }) => sum + weight, 0)).toBe(100);
  const { from, share } = sectorOf(perspectives.length - 1);
  expect(from + share).toBeCloseTo(1);
});

it("works out the overall score of each quarter from the weights", () => {
  expect(periods).toHaveLength(snapshots.length);
  expect(periods.map((_, quarter) => overallOf(quarter))).toEqual([64, 71, 78]);
});

it("moves from one quarter's score to the next", () => {
  expect([
    overallAt(strataTime.restOf(11)),
    overallAt(strataTime.restOf(13)),
    overallAt(strataTime.restOf(14)),
  ]).toEqual([0, 64, 78]);
  expect(overallAt(snapshots[1])).toBeCloseTo(71);
  expect(scoreAt(0, strataTime.restOf(14))).toBe(84);
});

it("is loose first, then in place round the ring", () => {
  expect([gatheredAt(4, strataTime.restOf(11)), ringAt(strataTime.restOf(11))]).toEqual([0, 0]);
  expect([gatheredAt(4, strataTime.restOf(13)), ringAt(strataTime.restOf(13))]).toEqual([1, 1]);
});

it("bands a score as low, fair or good", () => {
  expect([55, 60, 74, 75].map(bandOf)).toEqual([0, 1, 1, 2]);
});
