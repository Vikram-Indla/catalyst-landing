import { moodAt, openAt, sheetAt, writingAt } from "@/features/story/logic/robot";

it("looks down with busy hands at work, and waves when it is glad", () => {
  const working = moodAt({ work: 1, glad: 0 }, 0.4);
  const glad = moodAt({ work: 0, glad: 1 }, 0.4);
  expect(working.lookY).toBeLessThan(0);
  expect(working.left).toBeGreaterThan(glad.left);
  expect(glad.right).toBeGreaterThan(working.right);
});

it("blinks now and then, and never in a still picture", () => {
  expect(openAt(0)).toBe(1);
  expect(openAt(2.65)).toBeLessThan(1);
});

it("writes first and is glad after, and stands glad without a clock", () => {
  expect(writingAt(0)).toEqual({ work: 0, glad: 1 });
  expect(writingAt(3).work).toBeGreaterThan(0.9);
  expect(writingAt(7.2).glad).toBeGreaterThan(0.9);
});

it("sends one sheet after another", () => {
  expect(sheetAt(0, 0)).toBe(0);
  expect(sheetAt(0, 2.2)).toBeGreaterThan(sheetAt(1, 2.2));
  expect(sheetAt(0, 8)).toBe(1);
});
