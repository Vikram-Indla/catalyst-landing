import { hubs, hubSpot, risenAt } from "@/features/story/logic/everyday";
import { strataTime } from "@/features/story/logic/steps";
import { messagesFor } from "@/shared/i18n/messages";

it("has the words of every hub and a place for each", () => {
  expect(messagesFor("ar").story.scene.hubs).toHaveLength(hubs.length);
  const spots = hubs.map((_, n) => hubSpot(n)).map(({ x, y }) => `${x}|${y}`);
  expect(new Set(spots).size).toBe(hubs.length);
});

it("is there for its own step only", () => {
  hubs.forEach((_, n) => {
    expect([14, 15, 16].map((step) => risenAt(n, strataTime.restOf(step)))).toEqual([0, 1, 0]);
  });
});
