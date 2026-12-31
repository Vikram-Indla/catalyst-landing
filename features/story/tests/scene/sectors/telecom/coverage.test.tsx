import { Coverage } from "@/features/story/scene/sectors/telecom/coverage";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").sectors.telecom.scene;

it("shows the map first and last, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Coverage words={words} />, [2.5, 5.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
