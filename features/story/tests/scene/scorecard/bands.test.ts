import { bandTones } from "@/features/story/scene/scorecard/bands";

it("goes from bad news to good news", () => {
  expect(bandTones).toEqual(["red", "amber", "green"]);
});
