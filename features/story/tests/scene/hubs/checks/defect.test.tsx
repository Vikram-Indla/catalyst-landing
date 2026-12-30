import { Defect } from "@/features/story/scene/hubs/checks/defect";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").hubs.tests.scene;

it("logs the defect with its owner, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Defect words={words} />, [1.5, 2.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
