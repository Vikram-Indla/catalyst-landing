import { codeOf, example } from "@/features/opening/logic/example";
import { days, targetDays } from "@/features/story/logic/result";
import { pieceCount } from "@/features/story/logic/steps";

it("tells the same story as the scene below it", () => {
  expect(days.slice(0, example.actual.length)).toEqual(example.actual);
  expect(example.target).toBe(targetDays);
  expect(example.states).toHaveLength(pieceCount);
  expect(example.owners).toHaveLength(pieceCount);
});

it("numbers the pieces from one", () => {
  expect(codeOf(0)).toBe("PRM-1");
  expect(codeOf(5)).toBe("PRM-6");
});
