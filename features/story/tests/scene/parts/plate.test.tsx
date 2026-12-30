import { Plate } from "@/features/story/scene/parts/plate";

import { play, textsIn } from "../play";

it("holds its name, a line about it and its kind", async () => {
  const { root, written } = await play(
    <Plate wide={3} title="Pay online" note="Story" mark={{ icon: "story", tone: "green" }} />,
  );
  expect(written()).toEqual(expect.arrayContaining(["Pay online", "Story"]));
  expect(textsIn(root)).toHaveLength(3);
});
