import { story } from "@/features/story/logic/state";

it("starts at the beginning, moving, with nothing to draw yet", () => {
  expect(story).toEqual({
    target: 0,
    t: 0,
    pointerX: 0,
    pointerY: 0,
    isStill: false,
    invalidate: undefined,
  });
});
