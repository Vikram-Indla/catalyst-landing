import { zoomAt } from "@/features/story/logic/shots";

it("moves the camera a little and without a jump", () => {
  let before = zoomAt(0);
  for (let t = 0; t <= 11; t += 0.02) {
    const zoom = zoomAt(t);
    expect(Math.abs(zoom - before)).toBeLessThan(0.02);
    expect(Math.abs(zoom - 1)).toBeLessThan(0.1);
    before = zoom;
  }
  expect(zoomAt(11)).toBe(0.98);
});
