import { Matrix } from "@/features/story/scene/hubs/ideas/matrix";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.ideas.scene;

it("puts the ideas on a chart, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Matrix words={words} />, [2, 3.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
