import { Waiting } from "@/features/story/scene/hubs/projects/waiting";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.projects.scene;

it("shows where the work waits, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Waiting words={words} />, [3, 4.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
