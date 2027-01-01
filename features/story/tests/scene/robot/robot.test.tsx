import { moodAt } from "@/features/story/logic/robot";
import { Robot } from "@/features/story/scene/robot/robot";

import { play, shownIn } from "../play";

it("floats, and holds what it is given", async () => {
  const mood = () => moodAt({ work: 1, glad: 0 }, 1);
  const bare = await play(<Robot mood={mood} />);
  await bare.at(1, 1);
  const holding = await play(
    <Robot mood={mood}>
      <mesh />
    </Robot>,
  );
  await holding.at(1, 1);
  expect(shownIn(holding.root)).toBe(shownIn(bare.root) + 1);
});
