import { Runs } from "@/features/story/scene/hubs/checks/runs";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.tests.scene;

it("counts what passed in each run, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Runs words={words} />, [2, 3.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
