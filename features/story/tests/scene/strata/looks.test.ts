import { healths } from "@/features/story/logic/measures";
import { looks } from "@/features/story/scene/strata/looks";

it("colours every way a measure can stand, bad news red and good news green", () => {
  expect(healths.map((health) => looks[health].line)).toEqual(["red", "red", "amber", "green"]);
  expect(looks.good.chip).toBe("good");
});
