import { Late } from "@/features/story/scene/hubs/tasks/late";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.tasks.scene;

it("draws the late work going down, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Late words={words} />, [3, 4.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
