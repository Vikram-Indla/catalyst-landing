import { Runbook } from "@/features/story/scene/hubs/releases/runbook";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.releases.scene;

it("runs the evening step by step, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Runbook words={words} />, [2, 3.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
