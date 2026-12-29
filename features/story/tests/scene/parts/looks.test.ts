import { healths } from "@/features/story/logic/strategy";
import { looks } from "@/features/story/scene/parts/looks";

it("colours every way something can stand, bad news red and good news green", () => {
  expect(healths.map((health) => looks[health].line)).toEqual(["red", "amber", "green"]);
  expect(looks.good.chip).toBe("good");
});
