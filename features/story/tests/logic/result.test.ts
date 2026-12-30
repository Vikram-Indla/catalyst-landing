import { days, daysAt, monthGrown, targetDays } from "@/features/story/logic/result";
import { strataTime } from "@/features/story/logic/steps";
import { messagesFor } from "@/shared/i18n/messages";

it("goes down month by month and ends on the target", () => {
  expect([...days].sort((a, b) => b - a)).toEqual(days);
  expect(days.at(-1)).toBe(targetDays);
  expect(messagesFor("en").opening.screen.months).toHaveLength(days.length);
});

it("counts the goal down with the chart", () => {
  expect(daysAt(9)).toBe(30);
  expect(daysAt(strataTime.restOf(16))).toBe(targetDays);
  expect(monthGrown(0, 10.2)).toBeGreaterThan(monthGrown(3, 10.2));
});
