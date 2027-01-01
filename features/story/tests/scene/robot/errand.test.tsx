import { Errand } from "@/features/story/scene/robot/errand";

import { seenAt } from "../play";

it("comes for its job and leaves after it", async () => {
  const [before = 0, working = 0, done = 0, after = 0] = await seenAt(
    <Errand hub="projects" />,
    [0.9, 1.27, 1.68, 2.2],
  );
  expect(before).toBe(0);
  expect(working).toBeGreaterThan(done);
  expect(done).toBeGreaterThan(8);
  expect(after).toBe(0);
});
