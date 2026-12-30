import { Week } from "@/features/story/scene/hubs/tasks/week";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.tasks.scene;

it("draws the line of a full day, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Week words={words} />, [0.5, 1.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
