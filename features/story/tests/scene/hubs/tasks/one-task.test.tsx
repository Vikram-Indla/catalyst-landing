import { OneTask } from "@/features/story/scene/hubs/tasks/one-task";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.tasks.scene;

it("opens one task, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<OneTask words={words} />, [2, 3.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
