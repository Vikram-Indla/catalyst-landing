import { Coverage } from "@/features/story/scene/hubs/checks/coverage";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.tests.scene;

it("puts the requirements beside their checks, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Coverage words={words} />, [3, 4.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
