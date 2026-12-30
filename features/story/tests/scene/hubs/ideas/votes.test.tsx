import { Votes } from "@/features/story/scene/hubs/ideas/votes";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.ideas.scene;

it("counts the votes in heaps, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Votes words={words} />, [4, 1.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
