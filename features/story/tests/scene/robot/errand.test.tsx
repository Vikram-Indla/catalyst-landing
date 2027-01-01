import { Errand } from "@/features/story/scene/robot/errand";

import { seenAt } from "../play";

it("names what it leaves behind", async () => {
  const [bare = 0] = await seenAt(<Errand hub="tests" />, [5.68]);
  const [named = 0] = await seenAt(
    <Errand hub="tests" names={["One", "Two", "Three", "Four"]} />,
    [5.68],
  );
  expect(bare).toBeGreaterThan(0);
  expect(named).toBeGreaterThan(0);
  expect(named).not.toBe(bare);
});

it("comes for its job and leaves after it", async () => {
  const [before = 0, working = 0, done = 0, after = 0] = await seenAt(
    <Errand hub="projects" />,
    [0.9, 1.27, 1.68, 2.2],
  );
  expect(before).toBe(0);
  expect(working).toBeGreaterThan(8);
  expect(done).toBeGreaterThan(8);
  expect(after).toBe(0);
});
