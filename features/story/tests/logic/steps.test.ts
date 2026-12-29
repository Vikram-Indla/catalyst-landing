import {
  moduleShare,
  moduleStart,
  restOf,
  shareOf,
  stepAt,
  steps,
  storyLength,
  timeAt,
} from "@/features/story/logic/steps";
import { messagesFor } from "@/shared/i18n/messages";

const { story } = messagesFor("en");

it("has words for every step and a name for every chapter", () => {
  expect(story.steps).toHaveLength(steps.length);
  expect(messagesFor("ar").story.steps).toHaveLength(steps.length);
  expect(new Set(steps.map(({ module }) => module)).size).toBe(story.modules.length + 1);
});

it("rests each step while its own words are on screen", () => {
  steps.forEach((_, index) => {
    expect(stepAt(restOf(index))).toBe(index);
  });
});

it("fills one mark after the other", () => {
  expect(moduleShare(0, 0)).toBe(0);
  expect(moduleShare(0, moduleStart(1))).toBe(1);
  expect(moduleShare(1, moduleStart(1))).toBe(0);
  expect(moduleStart(99)).toBe(storyLength);
});

it("gives every step the same length of scrolling and never runs back", () => {
  steps.forEach((_, index) => {
    expect(stepAt(timeAt((index + 0.55) / steps.length))).toBe(index);
    expect(timeAt((index + 0.55) / steps.length)).toBeCloseTo(restOf(index));
  });
  const times = Array.from({ length: 400 }, (_, index) => timeAt(index / 399));
  expect([...times].sort((a, b) => a - b)).toEqual(times);
  expect([times[0], times.at(-1)]).toEqual([0, storyLength]);
});

it("knows where in the scroll a chapter begins", () => {
  expect(stepAt(timeAt(shareOf(1)))).toBe(3);
  expect(timeAt(shareOf(99))).toBe(storyLength);
});
