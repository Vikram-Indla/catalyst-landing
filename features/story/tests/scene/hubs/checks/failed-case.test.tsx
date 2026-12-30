import { FailedCase } from "@/features/story/scene/hubs/checks/failed-case";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.tests.scene;

it("opens the check that failed, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<FailedCase words={words} />, [0.5, 1.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
