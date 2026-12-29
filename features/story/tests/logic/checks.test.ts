import {
  checkCount,
  failedFirst,
  failingAt,
  passedAt,
  verdictOf,
} from "@/features/story/logic/checks";
import { restOf } from "@/features/story/logic/steps";

it("counts 117 of 120 while the weak piece fails, and all of them once it is fixed", () => {
  expect(checkCount).toBe(120);
  expect(passedAt(restOf(6) - 0.2)).toBe(0);
  expect(passedAt(restOf(7))).toBeCloseTo(117);
  expect(failingAt(restOf(7))).toBeCloseTo(failedFirst);
  expect(passedAt(5.9)).toBeCloseTo(checkCount);
  expect(failingAt(5.9)).toBeCloseTo(0);
});

it("fails one piece in the test, and the same one again in production", () => {
  expect(verdictOf(2, 5.5, 0.2)).toBe("none");
  expect(verdictOf(2, 5.5, 1)).toBe("fail");
  expect(verdictOf(2, 5.8, 2)).toBe("pass");
  expect(verdictOf(1, 5.5, 1)).toBe("pass");
  expect(verdictOf(2, 6.5, 2)).toBe("none");
  expect(verdictOf(2, 7.4, 2)).toBe("critical");
  expect(verdictOf(2, 7.7, 2)).toBe("fixed");
  expect(verdictOf(1, 7.4, 1)).toBe("none");
});
