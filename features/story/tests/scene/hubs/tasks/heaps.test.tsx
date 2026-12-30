import { Heaps } from "@/features/story/scene/hubs/tasks/heaps";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.tasks.scene;

it("names everyone under their pile, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Heaps words={words} />, [3.5, 0.4]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
