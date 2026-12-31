import { Reasons } from "@/features/story/scene/sectors/telecom/reasons";
import { messagesFor } from "@/shared/i18n/messages";

import { seenAt } from "../../play";

const words = messagesFor("en").sectors.telecom.scene;

it("sorts what the sites wait for, and is gone outside its step", async () => {
  const [away, shown] = await seenAt(<Reasons words={words} />, [3, 1.68]);
  expect(away).toBe(0);
  expect(shown).toBeGreaterThan(0);
});
