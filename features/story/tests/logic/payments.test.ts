import { eveningAt, minutesLeft, secondsAt, slowPart } from "@/features/story/logic/payments";
import { restOf } from "@/features/story/logic/steps";

it("is quick, then slow, then quick again", () => {
  expect(secondsAt(0.2)).toBeLessThan(1);
  expect(secondsAt(0.65)).toBeGreaterThan(7);
  expect(secondsAt(1)).toBeLessThan(1);
  expect(secondsAt((slowPart.from + slowPart.to) / 2)).toBeGreaterThan(7);
});

it("tells the evening from the warning to the fix, with 22 minutes to spare", () => {
  expect(secondsAt(eveningAt(restOf(10)))).toBeGreaterThan(5);
  expect(secondsAt(eveningAt(restOf(11)))).toBeLessThan(1);
  expect(minutesLeft(7)).toBe(60);
  expect(minutesLeft(restOf(11))).toBe(22);
});
