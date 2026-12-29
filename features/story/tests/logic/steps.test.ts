import {
  moduleShare,
  moduleStart,
  restOf,
  stepAt,
  steps,
  storyLength,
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
