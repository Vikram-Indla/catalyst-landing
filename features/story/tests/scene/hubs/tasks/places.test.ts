import { doneSpot, fullDay, pileAt, weekAt } from "@/features/story/scene/hubs/tasks/places";

it("stacks the tasks, and a sixth one passes the line of a full day", () => {
  expect(pileAt(1, 1).y).toBeGreaterThan(pileAt(1, 0).y);
  expect(weekAt(0, 4).y).toBeLessThan(fullDay);
  expect(weekAt(0, 5).y).toBeGreaterThan(fullDay);
  expect(doneSpot(4).x).toBe(doneSpot(0).x);
});
