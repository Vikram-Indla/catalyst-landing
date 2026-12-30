import { clock, clockText, passedAt } from "@/features/story/logic/hubs/incidents";

it("shows the minutes the words speak of", () => {
  expect([1.5, 2.6, 3.6, 5].map((t) => clockText(passedAt(t)))).toEqual([
    "0:01",
    "0:05",
    "0:26",
    "1:17",
  ]);
  expect(clock.taken).toBeLessThan(clock.allowed);
});
