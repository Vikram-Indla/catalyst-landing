import { Story } from "@/features/story/scene/hubs/projects/story";

import { seenAt } from "../../play";

it("comes out of the epic, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Story n={1} name="Get a receipt" done="Done" />, [0.2, 1.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
