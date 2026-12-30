import { Wall } from "@/features/story/scene/hubs/checks/wall";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.tests.scene;

it("shows every check at once, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Wall words={words} />, [3, 0.4]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
