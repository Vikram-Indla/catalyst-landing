import { strataTime } from "@/features/story/logic/steps";
import {
  arrivedAt,
  countedAt,
  isCheckedAt,
  isMarkedAt,
  mergedAt,
  millionAt,
  millions,
  millionSpot,
  reachOf,
  targets,
  untidyAt,
} from "@/features/story/logic/value";
import { messagesFor } from "@/shared/i18n/messages";

const [claimed, checked, measured] = [
  strataTime.restOf(7),
  strataTime.restOf(9),
  strataTime.restOf(10),
];

it("counts 12 as claimed, 9 once each is counted once, and 11 at last", () => {
  expect([claimed, checked, measured].map((t) => countedAt(t))).toEqual([12, 9, 11]);
  expect(targets.reduce((sum, target) => sum + target, 0)).toBe(12);
  expect(messagesFor("en").story.scene.benefits).toHaveLength(targets.length);
});

it("puts a repeated million back into the one it repeats", () => {
  expect([isMarkedAt(claimed), isMarkedAt(checked)]).toEqual([false, true]);
  expect([isCheckedAt(strataTime.restOf(8)), isCheckedAt(checked)]).toEqual([false, true]);
  const repeated = millions.filter(({ twin }) => twin !== undefined);
  expect(repeated).toHaveLength(3);
  for (const million of repeated) {
    expect(mergedAt(million, checked)).toBe(1);
    const home = millionSpot({ benefit: 0, level: million.twin ?? 0 });
    const { x, y, turn } = millionAt(million, checked);
    expect(x).toBeCloseTo(home.x);
    expect(y).toBeCloseTo(home.y);
    expect(turn).toBeCloseTo(0);
  }
});

it("straightens the piles", () => {
  expect([untidyAt(claimed), untidyAt(checked)]).toEqual([1, 0]);
  expect(millions.filter((million) => arrivedAt(million, claimed) === 1)).toHaveLength(12);
});

it("shows which benefit is short of its target", () => {
  expect(targets.map((_, n) => reachOf(n, checked))).toEqual(["good", "off", "risk"]);
  expect(targets.map((_, n) => reachOf(n, measured))).toEqual(["good", "risk", "good"]);
});
