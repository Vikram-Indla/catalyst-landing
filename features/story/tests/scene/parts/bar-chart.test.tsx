import { solid } from "@/features/story/scene/kit/palette";
import { BarChart } from "@/features/story/scene/parts/bar-chart";

import { play, shownWith } from "../play";

it("raises its bars one after the other, each with its number", async () => {
  const bars = [
    { name: "May", value: 5, tone: "red" },
    { name: "June", value: 1, tone: "green" },
  ] as const;
  const { root, at, written } = await play(<BarChart bars={bars} wide={4} high={2} from={1} />);
  await at(0.5);
  expect(shownWith(root, solid("red"))).toHaveLength(0);
  await at(2);
  expect(shownWith(root, solid("red"))).toHaveLength(1);
  expect(shownWith(root, solid("green"))).toHaveLength(1);
  expect(written()).toEqual(expect.arrayContaining(["May", "5", "June", "1"]));
});
