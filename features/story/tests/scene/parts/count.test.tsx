import { Count } from "@/features/story/scene/parts/count";

import { play } from "../play";

it("counts in whole numbers and writes each one once", async () => {
  const { at, written } = await play(<Count value={(t) => t * 1000} />);
  await at(1.2504);
  await at(1.25041);
  expect(written().filter((text) => text === "1,250")).toHaveLength(1);
});

it("shows tenths where they matter", async () => {
  const { at, written } = await play(<Count value={(t) => t} hasTenths />);
  await at(7.84);
  expect(written()).toContain("7.8");
});

it("types words as they come", async () => {
  const { at, written } = await play(<Count value={(t) => "why".slice(0, t)} />, { isRtl: true });
  await at(1);
  await at(3);
  expect(written()).toEqual(expect.arrayContaining(["w", "why"]));
});
