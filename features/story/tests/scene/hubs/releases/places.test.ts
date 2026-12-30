import { day, dayAt, gateAt } from "@/features/story/scene/hubs/releases/places";

it("lays the month out in weeks and the gates in a row", () => {
  expect(dayAt(8).x).toBe(dayAt(1).x);
  expect(dayAt(1).y - dayAt(8).y).toBeCloseTo(day.tall);
  expect(gateAt(1)).toBeGreaterThan(gateAt(0));
});
