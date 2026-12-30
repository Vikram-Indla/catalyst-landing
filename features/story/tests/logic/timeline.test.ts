import { evenTime } from "@/features/story/logic/hubs/even-time";
import { storyLength, strataTime } from "@/features/story/logic/steps";

it("fills one mark after the other", () => {
  expect(strataTime.passedOf(0, 0)).toBe(0);
  expect(strataTime.passedOf(0, strataTime.startOf(1))).toBe(1);
  expect(strataTime.passedOf(1, strataTime.startOf(1))).toBe(0);
  expect(strataTime.startOf(99)).toBe(storyLength);
});

it.each([
  ["the story of STRATA", strataTime, 17],
  ["a hub's story", evenTime, 6],
])("gives every step of %s the same length of scrolling and never runs back", (_, time, count) => {
  for (let index = 0; index < count; index += 1) {
    const read = time.timeAt((index + 0.55) / count);
    expect(time.stepAt(read)).toBe(index);
    expect(read).toBeCloseTo(time.restOf(index));
  }
  const times = Array.from({ length: 400 }, (_step, index) => time.timeAt(index / 399));
  expect([...times].sort((a, b) => a - b)).toEqual(times);
  expect([times[0], times.at(-1)]).toEqual([0, time.length]);
});

it("knows where in the scroll a chapter begins", () => {
  expect(strataTime.stepAt(strataTime.timeAt(strataTime.shareOf(1)))).toBe(3);
  expect(strataTime.timeAt(strataTime.shareOf(99))).toBe(storyLength);
});
