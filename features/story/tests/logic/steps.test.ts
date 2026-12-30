import { storyLength, strataTime } from "@/features/story/logic/steps";
import { messagesFor } from "@/shared/i18n/messages";

const { story } = messagesFor("en");

it("has words for every step and a name for every chapter", () => {
  const { length } = story.steps;
  expect(messagesFor("ar").story.steps).toHaveLength(length);
  expect(strataTime.stepAt(storyLength)).toBe(length - 1);
  expect(strataTime.startOf(story.modules.length - 1)).toBeLessThan(storyLength);
  expect(strataTime.startOf(story.modules.length + 1)).toBe(storyLength);
});

it("rests each step while its own words are on screen", () => {
  story.steps.forEach((_, index) => {
    expect(strataTime.stepAt(strataTime.restOf(index))).toBe(index);
  });
});
