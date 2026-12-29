import { Chip } from "@/features/story/scene/parts/chip";

import { play, shownIn } from "../play";

const states = [
  { text: "Waiting", tone: "idle" },
  { text: "Approved", tone: "good" },
] as const;

it("shows one status at a time, and none when there is none", async () => {
  const { root, at } = await play(<Chip states={states} now={(t) => t - 1} />);
  await at(1);
  expect(shownIn(root)).toBe(2);
  await at(0);
  expect(shownIn(root)).toBe(0);
});

it("gives a push when its status changes, not when it first appears", async () => {
  const { root, at } = await play(<Chip states={states} now={(t) => t} />);
  const [chip] = root.children;
  await at(0, 10);
  expect(chip?.scale.x).toBeCloseTo(1);
  await at(1, 11);
  await at(1, 11.15);
  expect(chip?.scale.x).toBeGreaterThan(1.1);
  await at(1, 20);
  expect(chip?.scale.x).toBeCloseTo(1);
});

it("shows its first status when it has only one", async () => {
  const { root, at } = await play(<Chip states={[{ text: "Overdue", tone: "bad" }]} />);
  await at(5);
  expect(shownIn(root)).toBe(2);
});
