import { Decision } from "@/features/story/scene/hubs/ideas/decision";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.ideas.scene;

it("shows the way to the decision, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Decision words={words} />, [3, 4.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
