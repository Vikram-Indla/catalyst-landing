import { vi } from "vitest";

import { flat } from "@/features/story/scene/kit/palette";
import type { Ribbon } from "@/features/story/scene/kit/ribbon";
import { Line } from "@/features/story/scene/parts/line";

import { play, shownIn, shownWith } from "../play";

it("lays itself out only while there is something of it to see", async () => {
  const lay = vi.fn<(ribbon: Ribbon, t: number, drawn: number) => void>();
  const { root, at } = await play(
    <Line tone={(t) => (t > 2 ? "red" : "sky")} drawn={(t) => t / 4} lay={lay} />,
  );
  await at(0);
  expect(shownIn(root)).toBe(0);
  await at(1);
  expect(shownWith(root, flat("sky"))).toHaveLength(1);
  expect(lay).toHaveBeenLastCalledWith(expect.anything(), 1, 0.25);
  await at(3);
  expect(shownWith(root, flat("red"))).toHaveLength(1);
});
