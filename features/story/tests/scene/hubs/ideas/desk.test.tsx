import { Desk } from "@/features/story/scene/hubs/ideas/desk";

import { seenAt } from "../../play";

it("shows how often the question comes, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Desk />, [3, 0.4]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
